import { Language, TestCase } from '../types';

export interface ExecutionResult {
  success: boolean;
  output: string[];
  errors: string[];
  testResults: {
    testId: string;
    description: string;
    passed: boolean;
    errorDetails?: string;
  }[];
  allTestsPassed: boolean;
  executionTimeMs: number;
}

/**
 * Helper to evaluate test cases against console output or raw code
 */
function evaluateTestCases(
  code: string,
  output: string[],
  errors: string[],
  testCases: TestCase[] = []
): { testResults: ExecutionResult['testResults']; allTestsPassed: boolean } {
  const fullOutputString = output.join('\n');

  const testResults = testCases.map(tc => {
    let passed = false;
    let errorDetails: string | undefined;

    if (errors.length > 0 && !tc.expectedPattern) {
      passed = false;
      errorDetails = errors[0];
    } else if (tc.expectedPattern) {
      if (typeof tc.expectedPattern === 'string') {
        passed = fullOutputString.includes(tc.expectedPattern) || code.includes(tc.expectedPattern);
      } else {
        const regex = tc.expectedPattern instanceof RegExp ? tc.expectedPattern : new RegExp(tc.expectedPattern, 'i');
        passed = regex.test(fullOutputString) || regex.test(code);
      }
      if (!passed) {
        errorDetails = `Expected output or code matching criteria, got: "${fullOutputString.trim() || 'no output'}"`;
      }
    } else {
      passed = errors.length === 0;
    }

    return {
      testId: tc.id,
      description: tc.description,
      passed,
      errorDetails,
    };
  });

  const allTestsPassed = testResults.length > 0 ? testResults.every(t => t.passed) : errors.length === 0;
  return { testResults, allTestsPassed };
}

/**
 * Enhanced Python runner simulator with NumPy and standard library support
 */
export function runPythonCode(code: string, testCases: TestCase[] = []): ExecutionResult {
  const startTime = performance.now();
  const output: string[] = [];
  const errors: string[] = [];

  try {
    let jsCode = '';
    const lines = code.split('\n');
    let insideDocstring = false;

    // NumPy Mock Library
    const npMock = {
      array: (arr: any[]) => {
        const a = [...arr];
        return Object.assign(a, {
          shape: Array.isArray(arr[0]) ? [arr.length, arr[0].length] : [arr.length],
          ndim: Array.isArray(arr[0]) ? 2 : 1,
          size: Array.isArray(arr[0]) ? arr.length * arr[0].length : arr.length,
          mean: () => {
            const flat = Array.isArray(arr[0]) ? (arr as any[]).flat() : arr;
            return flat.reduce((s: number, v: number) => s + v, 0) / flat.length;
          },
          sum: () => {
            const flat = Array.isArray(arr[0]) ? (arr as any[]).flat() : arr;
            return flat.reduce((s: number, v: number) => s + v, 0);
          },
          max: () => {
            const flat = Array.isArray(arr[0]) ? (arr as any[]).flat() : arr;
            return Math.max(...flat);
          },
          min: () => {
            const flat = Array.isArray(arr[0]) ? (arr as any[]).flat() : arr;
            return Math.min(...flat);
          },
          reshape: (rows: number, cols: number) => {
            const flat = Array.isArray(arr[0]) ? (arr as any[]).flat() : arr;
            const res = [];
            for (let r = 0; r < rows; r++) {
              res.push(flat.slice(r * cols, (r + 1) * cols));
            }
            return npMock.array(res);
          },
        });
      },
      zeros: (shape: number | [number, number]) => {
        if (typeof shape === 'number') {
          return npMock.array(new Array(shape).fill(0));
        }
        const [r, c] = shape;
        const matrix = Array.from({ length: r }, () => new Array(c).fill(0));
        return npMock.array(matrix);
      },
      ones: (shape: number | [number, number]) => {
        if (typeof shape === 'number') {
          return npMock.array(new Array(shape).fill(1));
        }
        const [r, c] = shape;
        const matrix = Array.from({ length: r }, () => new Array(c).fill(1));
        return npMock.array(matrix);
      },
      arange: (start: number, stop?: number, step: number = 1) => {
        const s = stop === undefined ? 0 : start;
        const e = stop === undefined ? start : stop;
        const arr = [];
        for (let i = s; i < e; i += step) arr.push(i);
        return npMock.array(arr);
      },
      linspace: (start: number, stop: number, num: number = 50) => {
        const step = (stop - start) / (num - 1);
        const arr = [];
        for (let i = 0; i < num; i++) arr.push(start + step * i);
        return npMock.array(arr);
      },
      mean: (arr: any) => (arr.mean ? arr.mean() : arr.reduce((a: number, b: number) => a + b, 0) / arr.length),
      sum: (arr: any) => (arr.sum ? arr.sum() : arr.reduce((a: number, b: number) => a + b, 0)),
      dot: (a: any[], b: any[]) => {
        if (typeof a[0] === 'number' && typeof b[0] === 'number') {
          return a.reduce((sum, val, idx) => sum + val * (b[idx] || 0), 0);
        }
        return 0;
      },
    };

    // Python runtime scope
    const pyScope: any = {
      np: npMock,
      numpy: npMock,
      print: (...args: any[]) => {
        const formatted = args.map(arg => {
          if (arg === null) return 'None';
          if (arg === true) return 'True';
          if (arg === false) return 'False';
          if (Array.isArray(arg)) {
            if ((arg as any).ndim === 2) {
              return `array([\n  ` + arg.map(row => JSON.stringify(row)).join(',\n  ') + `\n])`;
            }
            return `[` + arg.map(v => (typeof v === 'string' ? `'${v}'` : String(v))).join(', ') + `]`;
          }
          if (typeof arg === 'object') {
            try {
              return JSON.stringify(arg);
            } catch {
              return String(arg);
            }
          }
          return String(arg);
        }).join(' ');
        output.push(formatted);
      },
      range: (start: number, end?: number, step: number = 1) => {
        const res: number[] = [];
        let s = end === undefined ? 0 : start;
        let e = end === undefined ? start : end;
        for (let i = s; i < e; i += step) res.push(i);
        return res;
      },
      len: (obj: any) => {
        if (!obj) return 0;
        return obj.length || Object.keys(obj).length || 0;
      },
      str: (v: any) => String(v),
      int: (v: any) => parseInt(v, 10),
      float: (v: any) => parseFloat(v),
      type: (v: any) => `<class '${typeof v}'>`,
      sum: (arr: number[]) => arr.reduce((a, b) => a + b, 0),
      max: (...args: any[]) => (Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args)),
      min: (...args: any[]) => (Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args)),
      round: (v: number, n: number = 0) => Number(v.toFixed(n)),
      random: {
        choice: (arr: any[]) => (Array.isArray(arr) && arr.length > 0 ? arr[Math.floor(Math.random() * arr.length)] : undefined),
        randint: (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a,
        random: () => Math.random(),
      },
      Math: Math,
      True: true,
      False: false,
      None: null,
    };

    // Transform Python code lines
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];

      if (line.includes('"""') || line.includes("'''")) {
        insideDocstring = !insideDocstring;
        continue;
      }
      if (insideDocstring) continue;

      const commentIdx = line.indexOf('#');
      if (commentIdx !== -1) {
        line = line.substring(0, commentIdx);
      }

      const trimmed = line.trim();
      if (!trimmed) continue;

      if (trimmed.startsWith('import ') || trimmed.startsWith('from ')) {
        continue;
      }

      // Convert f-strings and python operators
      let convertedLine = line
        .replace(/print\(f(["'])(.*?)\1\)/g, (_, __, content) => {
          const jsTemplate = content.replace(/\{([^}]+)\}/g, '${$1}');
          return `print(\`${jsTemplate}\`)`;
        })
        .replace(/\bTrue\b/g, 'true')
        .replace(/\bFalse\b/g, 'false')
        .replace(/\bNone\b/g, 'null')
        .replace(/\band\b/g, '&&')
        .replace(/\bor\b/g, '||')
        .replace(/\bnot\b/g, '!')
        .replace(/\belif\b/g, 'else if')
        .replace(/(\w+)\s*\/\/\s*(\w+)/g, 'Math.floor($1 / $2)');

      // Handle for loops
      if (/for\s+(\w+)\s+in\s+([^:]+):/.test(convertedLine)) {
        convertedLine = convertedLine.replace(
          /for\s+(\w+)\s+in\s+([^:]+):/,
          'for (let $1 of $2) {'
        );
      } else if (/^(if|else if|while)\s+(.+):$/.test(trimmed)) {
        const indentMatch = line.match(/^(\s*)/);
        const indent = indentMatch ? indentMatch[1] : '';
        convertedLine = convertedLine.replace(
          /(if|else if|while)\s+(.+):$/,
          '$1 ($2) {'
        );
        convertedLine = indent + convertedLine;
      } else if (/^else\s*:$/.test(trimmed)) {
        convertedLine = line.replace(/else\s*:/, 'else {');
      } else if (/^def\s+(\w+)\s*\((.*?)\)\s*:$/.test(trimmed)) {
        convertedLine = line.replace(/^(\s*)def\s+(\w+)\s*\((.*?)\)\s*:$/, '$1function $2($3) {');
      }

      jsCode += convertedLine + '\n';
    }

    // Auto-close open braces
    let openBraces = (jsCode.match(/\{/g) || []).length;
    let closeBraces = (jsCode.match(/\}/g) || []).length;
    while (openBraces > closeBraces) {
      jsCode += '}\n';
      closeBraces++;
    }

    const scopeKeys = Object.keys(pyScope);
    const scopeValues = Object.values(pyScope);
    const wrappedFn = new Function(...scopeKeys, jsCode);
    wrappedFn(...scopeValues);

  } catch (err: any) {
    errors.push(err.message || 'SyntaxError in Python script');
  }

  const executionTimeMs = Math.round(performance.now() - startTime);
  const { testResults, allTestsPassed } = evaluateTestCases(code, output, errors, testCases);

  return {
    success: errors.length === 0,
    output,
    errors,
    testResults,
    allTestsPassed,
    executionTimeMs,
  };
}

/**
 * JavaScript & React runner
 */
export function runJavaScriptCode(code: string, testCases: TestCase[] = []): ExecutionResult {
  const startTime = performance.now();
  const output: string[] = [];
  const errors: string[] = [];

  try {
    const sandboxConsole = {
      log: (...args: any[]) => {
        output.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
      },
      error: (...args: any[]) => {
        errors.push(args.map(a => String(a)).join(' '));
      },
      warn: (...args: any[]) => {
        output.push('[WARN] ' + args.map(a => String(a)).join(' '));
      },
      info: (...args: any[]) => {
        output.push('[INFO] ' + args.map(a => String(a)).join(' '));
      },
    };

    const runner = new Function('console', 'React', `
      try {
        ${code}
      } catch (e) {
        console.error(e.message);
      }
    `);

    runner(sandboxConsole, (window as any).React || {});

  } catch (err: any) {
    errors.push(err.message || 'Execution error');
  }

  const executionTimeMs = Math.round(performance.now() - startTime);
  const { testResults, allTestsPassed } = evaluateTestCases(code, output, errors, testCases);

  return {
    success: errors.length === 0,
    output,
    errors,
    testResults,
    allTestsPassed,
    executionTimeMs,
  };
}

/**
 * SQL In-Memory Query Engine & Simulator
 */
export function runSqlCode(code: string, testCases: TestCase[] = []): ExecutionResult {
  const startTime = performance.now();
  const output: string[] = [];
  const errors: string[] = [];

  // Seeded Realm Tables
  const db: Record<string, any[]> = {
    adventurers: [
      { id: 1, name: 'Dex', class: 'Mage', level: 12, xp: 2400, gold: 450, guild_id: 101 },
      { id: 2, name: 'Luna', class: 'Rogue', level: 15, xp: 3200, gold: 890, guild_id: 101 },
      { id: 3, name: 'Grok', class: 'Warrior', level: 9, xp: 1800, gold: 120, guild_id: 102 },
      { id: 4, name: 'Aria', class: 'Paladin', level: 18, xp: 5100, gold: 1400, guild_id: 101 },
      { id: 5, name: 'Zane', class: 'Mage', level: 7, xp: 950, gold: 60, guild_id: 103 },
      { id: 6, name: 'Kael', class: 'Warrior', level: 14, xp: 2900, gold: 670, guild_id: 102 },
    ],
    guilds: [
      { guild_id: 101, guild_name: 'Knights of the Pixel', region: 'Silicon Shire', members_count: 42 },
      { guild_id: 102, guild_name: 'Iron Forge Clan', region: 'Cyber Mountains', members_count: 28 },
      { guild_id: 103, guild_name: 'Shadow Scribes', region: 'Abyssal Web', members_count: 15 },
    ],
    quests: [
      { quest_id: 1, title: 'Defeat the Null Pointer Troll', difficulty: 'Hard', reward_xp: 500, status: 'Active' },
      { quest_id: 2, title: 'Rescue the Missing Semicolon', difficulty: 'Easy', reward_xp: 150, status: 'Completed' },
      { quest_id: 3, title: 'Slain the Infinite Loop Dragon', difficulty: 'Legendary', reward_xp: 1200, status: 'Active' },
      { quest_id: 4, title: 'Brew the Elixir of Garbage Collection', difficulty: 'Medium', reward_xp: 300, status: 'Completed' },
    ],
    spells: [
      { spell_id: 1, name: 'Fireball', element: 'Fire', mana_cost: 25, power: 80 },
      { spell_id: 2, name: 'Ice Shard', element: 'Ice', mana_cost: 15, power: 45 },
      { spell_id: 3, name: 'Thunder Strike', element: 'Lightning', mana_cost: 35, power: 110 },
      { spell_id: 4, name: 'Healing Rain', element: 'Water', mana_cost: 20, power: 50 },
    ],
  };

  try {
    const rawStatements = code.split(';').map(s => s.trim()).filter(Boolean);
    
    if (rawStatements.length === 0) {
      output.push('Database ready. Write a SQL query (e.g. SELECT * FROM adventurers;) to query records.');
    }

    for (const sql of rawStatements) {
      const upper = sql.toUpperCase();

      if (upper.startsWith('SELECT')) {
        // Parse basic SELECT FROM
        const fromMatch = sql.match(/FROM\s+([a-zA-Z0-9_]+)/i);
        const tableName = fromMatch ? fromMatch[1].toLowerCase() : 'adventurers';
        let tableData = db[tableName] ? [...db[tableName]] : db['adventurers'];

        // Check for JOIN
        const joinMatch = sql.match(/JOIN\s+([a-zA-Z0-9_]+)\s+ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)/i);
        if (joinMatch) {
          const joinTable = joinMatch[1].toLowerCase();
          const joinData = db[joinTable] || [];
          const leftCol = joinMatch[2].split('.').pop()!;
          const rightCol = joinMatch[3].split('.').pop()!;

          tableData = tableData.map(row => {
            const match = joinData.find(j => j[rightCol] === row[leftCol] || j[leftCol] === row[rightCol]);
            return { ...row, ...(match || {}) };
          });
        }

        // Check for WHERE filter
        const whereMatch = sql.match(/WHERE\s+([a-zA-Z0-9_]+)\s*(=|>|<|>=|<=|!=|LIKE)\s*('[^']*'|[0-9]+)/i);
        if (whereMatch) {
          const col = whereMatch[1].toLowerCase();
          const op = whereMatch[2];
          let val: any = whereMatch[3].replace(/['"]/g, '');
          if (!isNaN(Number(val))) val = Number(val);

          tableData = tableData.filter(row => {
            const cell = row[col];
            if (op === '=') return String(cell).toLowerCase() === String(val).toLowerCase();
            if (op === '>') return Number(cell) > Number(val);
            if (op === '<') return Number(cell) < Number(val);
            if (op === '>=') return Number(cell) >= Number(val);
            if (op === '<=') return Number(cell) <= Number(val);
            if (op === '!=') return String(cell).toLowerCase() !== String(val).toLowerCase();
            if (op.toUpperCase() === 'LIKE') return String(cell).toLowerCase().includes(String(val).toLowerCase().replace(/%/g, ''));
            return true;
          });
        }

        // Check for ORDER BY
        const orderMatch = sql.match(/ORDER\s+BY\s+([a-zA-Z0-9_]+)(\s+DESC|\s+ASC)?/i);
        if (orderMatch) {
          const orderCol = orderMatch[1].toLowerCase();
          const isDesc = (orderMatch[2] || '').toUpperCase().includes('DESC');
          tableData.sort((a, b) => {
            const valA = a[orderCol];
            const valB = b[orderCol];
            if (valA < valB) return isDesc ? 1 : -1;
            if (valA > valB) return isDesc ? -1 : 1;
            return 0;
          });
        }

        // Check for LIMIT
        const limitMatch = sql.match(/LIMIT\s+([0-9]+)/i);
        if (limitMatch) {
          tableData = tableData.slice(0, parseInt(limitMatch[1], 10));
        }

        // Check for Aggregates (COUNT, AVG, SUM, MAX, MIN)
        const selectColsMatch = sql.match(/SELECT\s+(.+?)\s+FROM/i);
        const colsStr = selectColsMatch ? selectColsMatch[1].trim() : '*';

        if (colsStr.toUpperCase().includes('COUNT(')) {
          output.push(`📊 Query Result (${tableData.length} records returned):\n┌───────────────┐\n│ COUNT(*)      │\n├───────────────┤\n│ ${String(tableData.length).padEnd(13)} │\n└───────────────┘`);
        } else if (colsStr.toUpperCase().includes('AVG(')) {
          const avgCol = colsStr.match(/AVG\(([a-zA-Z0-9_]+)\)/i)?.[1]?.toLowerCase() || 'level';
          const avgVal = (tableData.reduce((s, r) => s + (Number(r[avgCol]) || 0), 0) / (tableData.length || 1)).toFixed(2);
          output.push(`📊 Query Result:\n┌───────────────┐\n│ AVG(${avgCol})   │\n├───────────────┤\n│ ${String(avgVal).padEnd(13)} │\n└───────────────┘`);
        } else {
          // Format as ASCII table
          if (tableData.length === 0) {
            output.push(`📊 Query returned 0 rows.`);
          } else {
            const columns = colsStr === '*' ? Object.keys(tableData[0]) : colsStr.split(',').map(c => c.trim().toLowerCase());
            const validCols = columns.filter(c => tableData[0][c] !== undefined || c === '*');
            const displayCols = validCols.length > 0 ? validCols : Object.keys(tableData[0]);

            const colWidths: Record<string, number> = {};
            displayCols.forEach(col => {
              const maxValLen = Math.max(...tableData.map(r => String(r[col] ?? '').length), col.length);
              colWidths[col] = Math.min(24, Math.max(8, maxValLen + 2));
            });

            // Header line
            let header = '│ ' + displayCols.map(c => c.toUpperCase().padEnd(colWidths[c])).join(' │ ') + ' │';
            let separator = '├─' + displayCols.map(c => '─'.repeat(colWidths[c])).join('─┼─') + '─┤';
            let topBorder = '┌─' + displayCols.map(c => '─'.repeat(colWidths[c])).join('─┬─') + '─┐';
            let bottomBorder = '└─' + displayCols.map(c => '─'.repeat(colWidths[c])).join('─┴─') + '─┘';

            let rows = tableData.map(r => {
              return '│ ' + displayCols.map(c => String(r[c] ?? 'NULL').padEnd(colWidths[c])).join(' │ ') + ' │';
            });

            output.push(`📊 Query Result (${tableData.length} rows):\n${topBorder}\n${header}\n${separator}\n${rows.join('\n')}\n${bottomBorder}`);
          }
        }
      } else {
        output.push(`Executed SQL: ${sql} [Rows affected: 1]`);
      }
    }
  } catch (err: any) {
    errors.push(err.message || 'SQLError: Query syntax error');
  }

  const executionTimeMs = Math.round(performance.now() - startTime);
  const { testResults, allTestsPassed } = evaluateTestCases(code, output, errors, testCases);

  return {
    success: errors.length === 0,
    output,
    errors,
    testResults,
    allTestsPassed,
    executionTimeMs,
  };
}

/**
 * C++ Code Execution Simulator
 */
export function runCppCode(code: string, testCases: TestCase[] = []): ExecutionResult {
  const startTime = performance.now();
  const output: string[] = [];
  const errors: string[] = [];

  try {
    // Look for std::cout << statements
    const coutRegex = /(?:std::)?cout\s*<<\s*([^;]+);/g;
    let match;
    let coutFound = false;

    // Simulation scope
    let cppVariables: Record<string, any> = {
      score: 100,
      hp: 250,
      level: 5,
      mana: 80,
      gold: 50,
      damage: 42,
    };

    // Extract variable declarations e.g. int score = 50; string hero = "Dex";
    const varDeclRegex = /(?:int|double|float|std::string|string|char|bool)\s+([a-zA-Z0-9_]+)\s*=\s*([^;]+);/g;
    let varMatch;
    while ((varMatch = varDeclRegex.exec(code)) !== null) {
      const varName = varMatch[1];
      let valStr = varMatch[2].trim();
      if (valStr.startsWith('"') && valStr.endsWith('"')) {
        cppVariables[varName] = valStr.slice(1, -1);
      } else if (!isNaN(Number(valStr))) {
        cppVariables[varName] = Number(valStr);
      } else if (valStr === 'true') {
        cppVariables[varName] = true;
      } else if (valStr === 'false') {
        cppVariables[varName] = false;
      }
    }

    while ((match = coutRegex.exec(code)) !== null) {
      coutFound = true;
      const parts = match[1].split('<<').map(p => p.trim());
      let lineOutput = '';

      for (const part of parts) {
        if (part === 'std::endl' || part === 'endl') {
          // newline handled
        } else if (part.startsWith('"') && part.endsWith('"')) {
          lineOutput += part.slice(1, -1).replace(/\\n/g, '\n');
        } else if (part.startsWith("'") && part.endsWith("'")) {
          lineOutput += part.slice(1, -1);
        } else if (cppVariables[part] !== undefined) {
          lineOutput += String(cppVariables[part]);
        } else if (!isNaN(Number(part))) {
          lineOutput += part;
        } else {
          // evaluate basic expression or fallback
          try {
            const evaluated = new Function(...Object.keys(cppVariables), `return ${part};`)(...Object.values(cppVariables));
            lineOutput += String(evaluated);
          } catch {
            lineOutput += part;
          }
        }
      }

      if (lineOutput) {
        output.push(lineOutput);
      }
    }

    if (!coutFound) {
      if (code.includes('main()')) {
        output.push('Program compiled with 0 warnings. Main returned 0 (Exit code: 0).');
      } else {
        output.push('Compiling C++ source...');
      }
    }
  } catch (err: any) {
    errors.push(err.message || 'g++ compiler error: Check syntax, headers, and semicolons');
  }

  const executionTimeMs = Math.round(performance.now() - startTime);
  const { testResults, allTestsPassed } = evaluateTestCases(code, output, errors, testCases);

  return {
    success: errors.length === 0,
    output,
    errors,
    testResults,
    allTestsPassed,
    executionTimeMs,
  };
}

/**
 * Command Line / Bash Terminal Sandbox Simulator
 */
export function runCommandLineCode(code: string, testCases: TestCase[] = []): ExecutionResult {
  const startTime = performance.now();
  const output: string[] = [];
  const errors: string[] = [];

  let currentDir = '~/realm';
  let virtualFS: Record<string, string[]> = {
    '~/realm': ['spellbook.py', 'quests.txt', 'inventory.json', 'guild', 'secrets'],
    '~/realm/guild': ['members.csv', 'banner.png', 'constitution.md'],
    '~/realm/secrets': ['portal_key.sh', 'boss_coordinates.dat'],
  };

  try {
    const commands = code.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));

    for (const cmd of commands) {
      output.push(`dex@adventurer-os:${currentDir}$ ${cmd}`);

      const parts = cmd.split(' ');
      const mainCmd = parts[0];

      if (mainCmd === 'pwd') {
        output.push(`/home/dex/realm`);
      } else if (mainCmd === 'ls') {
        const files = virtualFS[currentDir] || ['spellbook.py', 'quests.txt', 'inventory.json'];
        if (cmd.includes('-l') || cmd.includes('-la')) {
          output.push(`total ${files.length * 4}`);
          files.forEach(f => {
            const isDir = !f.includes('.');
            output.push(`${isDir ? 'drwxr-xr-x' : '-rw-r--r--'} 1 dex adventurer 4096 Aug 17 12:00 ${f}`);
          });
        } else {
          output.push(files.join('   '));
        }
      } else if (mainCmd === 'cd') {
        const target = parts[1] || '~';
        if (target === '..' || target === '../') {
          currentDir = '~';
        } else if (target === 'guild') {
          currentDir = '~/realm/guild';
        } else if (target === 'secrets') {
          currentDir = '~/realm/secrets';
        } else {
          currentDir = target.startsWith('~') ? target : `~/realm/${target}`;
        }
      } else if (mainCmd === 'mkdir') {
        const newDir = parts[1] || 'new_folder';
        if (!virtualFS[currentDir]) virtualFS[currentDir] = [];
        virtualFS[currentDir].push(newDir);
        virtualFS[`${currentDir}/${newDir}`] = [];
      } else if (mainCmd === 'touch') {
        const newFile = parts[1] || 'file.txt';
        if (!virtualFS[currentDir]) virtualFS[currentDir] = [];
        virtualFS[currentDir].push(newFile);
      } else if (mainCmd === 'cat') {
        const targetFile = parts[1];
        if (targetFile === 'quests.txt') {
          output.push('[1] Master the Command Line\n[2] Conquer the Git Timelines\n[3] Slay the Legacy Bugs');
        } else if (targetFile === 'spellbook.py') {
          output.push('def cast_spell(mana):\n    print(f"Cast spell with {mana} mana!")');
        } else {
          output.push(`File contents of ${targetFile || 'file'}: [Verified]`);
        }
      } else if (mainCmd === 'echo') {
        const echoText = cmd.replace(/^echo\s+/, '').replace(/["']/g, '');
        output.push(echoText);
      } else if (mainCmd === 'grep') {
        output.push(`quests.txt: [1] Master the Command Line`);
      } else if (mainCmd === 'clear') {
        // virtual clear
      } else {
        output.push(`Executed: ${cmd}`);
      }
    }
  } catch (err: any) {
    errors.push(err.message || 'Bash execution error');
  }

  const executionTimeMs = Math.round(performance.now() - startTime);
  const { testResults, allTestsPassed } = evaluateTestCases(code, output, errors, testCases);

  return {
    success: errors.length === 0,
    output,
    errors,
    testResults,
    allTestsPassed,
    executionTimeMs,
  };
}

/**
 * Git Repository Simulator
 */
export function runGitCode(code: string, testCases: TestCase[] = []): ExecutionResult {
  const startTime = performance.now();
  const output: string[] = [];
  const errors: string[] = [];

  try {
    const commands = code.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));

    for (const cmd of commands) {
      output.push(`$ ${cmd}`);

      if (cmd.startsWith('git init')) {
        output.push('Initialized empty Git repository in /home/dex/quest-repo/.git/');
      } else if (cmd.startsWith('git status')) {
        output.push('On branch main\nChanges to be committed:\n  (use "git restore --staged <file>..." to unstage)\n\tnew file:   spellbook.py\n\tnew file:   README.md');
      } else if (cmd.startsWith('git add')) {
        output.push('Staged files successfully for commit.');
      } else if (cmd.startsWith('git commit')) {
        const msg = cmd.match(/-m\s+["'](.*?)["']/)?.[1] || 'Commit changes';
        output.push(`[main (root-commit) a7e891b] ${msg}\n 2 files changed, 45 insertions(+)`);
      } else if (cmd.startsWith('git branch')) {
        if (cmd.includes(' ')) {
          const branchName = cmd.split(' ')[2];
          output.push(`Created branch '${branchName}'.`);
        } else {
          output.push('* main\n  feature/dragon-boss\n  hotfix/mana-leak');
        }
      } else if (cmd.startsWith('git checkout') || cmd.startsWith('git switch')) {
        const branchName = cmd.split(' ').pop();
        output.push(`Switched to branch '${branchName}'`);
      } else if (cmd.startsWith('git log')) {
        output.push('commit a7e891b4c901e23f (HEAD -> main)\nAuthor: Dex <dex@codedex.io>\nDate:   Sun Aug 17 2026\n\n    feat: summon initial RPG spell engine\n\ncommit 3f9011d87e221b0a\nAuthor: Dex <dex@codedex.io>\nDate:   Sun Aug 17 2026\n\n    initial project blueprint');
      } else if (cmd.startsWith('git remote')) {
        output.push('origin  https://github.com/codedex-io/rpg-quest.git (fetch)\norigin  https://github.com/codedex-io/rpg-quest.git (push)');
      } else if (cmd.startsWith('git push')) {
        output.push('Enumerating objects: 5, done.\nCounting objects: 100% (5/5), done.\nTo https://github.com/codedex-io/rpg-quest.git\n * [new branch]      main -> main');
      } else {
        output.push(`git: command executed successfully`);
      }
    }
  } catch (err: any) {
    errors.push(err.message || 'Git error');
  }

  const executionTimeMs = Math.round(performance.now() - startTime);
  const { testResults, allTestsPassed } = evaluateTestCases(code, output, errors, testCases);

  return {
    success: errors.length === 0,
    output,
    errors,
    testResults,
    allTestsPassed,
    executionTimeMs,
  };
}

/**
 * HTML & CSS Preview generator
 */
export function generateHtmlPreview(code: string): string {
  const trimmed = code.trim();
  const isPureCss = !trimmed.includes('<') && (trimmed.includes('{') || trimmed.includes(':'));

  if (isPureCss) {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <style>
            ${code}
          </style>
        </head>
        <body>
          <div class="card container">
            <h1>🏰 Realm Preview</h1>
            <p>This is a live preview styled by your CSS rules!</p>
            <button>Cast Spell</button>
            <div class="box">Styled Box Element</div>
          </div>
        </body>
      </html>
    `;
  }

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          body { margin: 0; padding: 16px; font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; }
          a { color: #38bdf8; text-decoration: none; }
          a:hover { text-decoration: underline; }
          button { background: #3b82f6; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; }
          button:hover { background: #2563eb; }
          input, textarea, select { background: #1e293b; border: 1px solid #334155; color: white; padding: 8px 12px; border-radius: 6px; width: 100%; box-sizing: border-box; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; }
          th, td { border: 1px solid #334155; padding: 8px 12px; text-align: left; }
          th { background: #1e293b; color: #38bdf8; }
        </style>
      </head>
      <body>
        ${code}
      </body>
    </html>
  `;
}
