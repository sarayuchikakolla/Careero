// Languages offered in the coding workspace. `id` must match a key in supabase/functions/_shared/judge.ts (LANGS).
export interface LanguageInfo {
  id: string;
  label: string;
  monaco: string; // Monaco editor language id
  tabSize: number;
  template: string; // starter code: reads stdin, prints to stdout
}

const t = (...lines: string[]) => lines.join("\n") + "\n";

export const LANGUAGES: LanguageInfo[] = [
  {
    id: "cpp", label: "C++", monaco: "cpp", tabSize: 4,
    template: t(
      "#include <bits/stdc++.h>",
      "using namespace std;",
      "",
      "int main() {",
      "    ios::sync_with_stdio(false);",
      "    cin.tie(nullptr);",
      "",
      "    // Read the input with cin and print the answer with cout.",
      "    // Example: int n; cin >> n;",
      "",
      "    return 0;",
      "}",
    ),
  },
  {
    id: "python", label: "Python", monaco: "python", tabSize: 4,
    template: t(
      "import sys",
      "",
      "def main():",
      "    data = sys.stdin.read().split()",
      "    # Parse `data` and print the answer.",
      "    # Example: n = int(data[0])",
      "",
      "main()",
    ),
  },
  {
    id: "java", label: "Java", monaco: "java", tabSize: 4,
    template: t(
      "import java.util.*;",
      "import java.io.*;",
      "",
      "public class Main {",
      "    public static void main(String[] args) throws IOException {",
      "        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));",
      "        // Read with br.readLine() (+ StringTokenizer) and print with System.out.println.",
      "        // Example: int n = Integer.parseInt(br.readLine().trim());",
      "    }",
      "}",
    ),
  },
  {
    id: "c", label: "C", monaco: "c", tabSize: 4,
    template: t(
      "#include <stdio.h>",
      "",
      "int main(void) {",
      "    // Read the input with scanf and print the answer with printf.",
      "    // Example: int n; scanf(\"%d\", &n);",
      "",
      "    return 0;",
      "}",
    ),
  },
  {
    id: "javascript", label: "JavaScript (Node.js)", monaco: "javascript", tabSize: 2,
    template: t(
      "const lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");",
      "// Parse `lines` and print the answer with console.log.",
      "// Example: const n = parseInt(lines[0]);",
    ),
  },
  {
    id: "typescript", label: "TypeScript", monaco: "typescript", tabSize: 2,
    template: t(
      "declare const require: any;",
      "const lines: string[] = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");",
      "// Parse `lines` and print the answer with console.log.",
      "// Example: const n: number = parseInt(lines[0]);",
    ),
  },
  {
    id: "csharp", label: "C#", monaco: "csharp", tabSize: 4,
    template: t(
      "using System;",
      "using System.Collections.Generic;",
      "using System.Linq;",
      "",
      "public class Program {",
      "    public static void Main(string[] args) {",
      "        // Read with Console.ReadLine() and print with Console.WriteLine.",
      "        // Example: int n = int.Parse(Console.ReadLine().Trim());",
      "    }",
      "}",
    ),
  },
  {
    id: "go", label: "Go", monaco: "go", tabSize: 4,
    template: t(
      "package main",
      "",
      "import (",
      "\t\"bufio\"",
      "\t\"fmt\"",
      "\t\"os\"",
      ")",
      "",
      "func main() {",
      "\tin := bufio.NewReader(os.Stdin)",
      "\tout := bufio.NewWriter(os.Stdout)",
      "\tdefer out.Flush()",
      "",
      "\tvar n int",
      "\tfmt.Fscan(in, &n) // example: read one integer",
      "\t// Read the rest of the input, then print the answer with fmt.Fprintln(out, ...)",
      "}",
    ),
  },
  {
    id: "kotlin", label: "Kotlin", monaco: "kotlin", tabSize: 4,
    template: t(
      "import java.io.*",
      "import java.util.*",
      "",
      "fun main() {",
      "    val br = BufferedReader(InputStreamReader(System.`in`))",
      "    // Read with br.readLine() and print with println(...).",
      "    // Example: val n = br.readLine().trim().toInt()",
      "}",
    ),
  },
  {
    id: "rust", label: "Rust", monaco: "rust", tabSize: 4,
    template: t(
      "use std::io::{self, Read};",
      "",
      "fn main() {",
      "    let mut input = String::new();",
      "    io::stdin().read_to_string(&mut input).unwrap();",
      "    let mut it = input.split_whitespace();",
      "    // Parse values with it.next().unwrap().parse::<i64>().unwrap() and print with println!.",
      "    let _ = &mut it;",
      "}",
    ),
  },
  {
    id: "swift", label: "Swift", monaco: "swift", tabSize: 4,
    template: t(
      "import Foundation",
      "",
      "// Read with readLine() and print with print(...).",
      "// Example: let n = Int(readLine()!)!",
    ),
  },
  {
    id: "php", label: "PHP", monaco: "php", tabSize: 4,
    template: t(
      "<?php",
      "$lines = explode(\"\\n\", stream_get_contents(STDIN));",
      "// Parse $lines and print the answer with echo.",
      "// Example: $n = intval($lines[0]);",
    ),
  },
  {
    id: "ruby", label: "Ruby", monaco: "ruby", tabSize: 2,
    template: t(
      "lines = STDIN.read.split(\"\\n\")",
      "# Parse lines and print the answer with puts.",
      "# Example: n = lines[0].to_i",
    ),
  },
  {
    id: "scala", label: "Scala", monaco: "scala", tabSize: 2,
    template: t(
      "import scala.io.StdIn",
      "",
      "object Main {",
      "  def main(args: Array[String]): Unit = {",
      "    // Read with StdIn.readLine() and print with println(...).",
      "    // Example: val n = StdIn.readLine().trim.toInt",
      "  }",
      "}",
    ),
  },
  {
    id: "dart", label: "Dart", monaco: "dart", tabSize: 2,
    template: t(
      "import 'dart:io';",
      "",
      "void main() {",
      "  // Read with stdin.readLineSync() and print with print(...).",
      "  // Example: int n = int.parse(stdin.readLineSync()!.trim());",
      "}",
    ),
  },
  {
    id: "r", label: "R", monaco: "r", tabSize: 2,
    template: t(
      "con <- file(\"stdin\")",
      "lines <- readLines(con)",
      "close(con)",
      "# Parse `lines` and print the answer with cat() or print().",
      "# Example: n <- as.integer(lines[1])",
    ),
  },
];

export const DEFAULT_LANGUAGE = "cpp";
export const getLanguage = (id: string): LanguageInfo => LANGUAGES.find((l) => l.id === id) ?? LANGUAGES[0];
