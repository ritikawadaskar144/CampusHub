const fs = require('node:fs');
const path = require('node:path');
const { SEED_UPLOADS_DIR } = require('./config');
const { getDb } = require('./db');

const SAMPLE_RESOURCES = [
  {
    id: 'seed-note-dsa',
    category: 'notes',
    sub_type: 'Unit Notes',
    title: 'Data Structures & Algorithms — Complete Unit Notes',
    description: 'Comprehensive notes covering asymptotic analysis, linked lists, stacks, queues, trees, heaps, graph algorithms, and dynamic programming.',
    subject: 'DSA',
    branch: 'CSE',
    semester: 3,
    year: 2026,
    author_name: 'Aarav Sharma',
    tags: ['Arrays', 'Trees', 'Graphs', 'DP'],
    downloads: 1324,
    featured: 1,
    file_orig_name: 'DSA_Complete_Unit_Notes.txt',
    preview_points: [
      'Unit 1: Big-O, Omega, Theta notations & Master Theorem',
      'Unit 2: Stacks, Queues, Infix-to-Postfix & Linked Lists',
      'Unit 3: BST, AVL Rotations, Heaps & Priority Queues',
      'Unit 4: BFS, DFS, Dijkstra, Kruskal & Prim MST',
      'Unit 5: Greedy vs Dynamic Programming with solved examples'
    ],
    content: `COMPLEXITY CHEAT SHEET
- Binary Search: O(log n)
- Merge Sort / Heap Sort: O(n log n)
- Quick Sort: Avg O(n log n), Worst O(n^2)
- BFS / DFS (adj list): O(V + E)
- Dijkstra (min-heap): O((V + E) log V)`
  },
  {
    id: 'seed-note-os',
    category: 'notes',
    sub_type: 'Unit Notes',
    title: 'Operating Systems — Scheduling, Deadlocks & Memory',
    description: 'Clear explanations and numerical examples for CPU scheduling, semaphores, Banker’s algorithm, paging, TLB hit ratio, and disk scheduling.',
    subject: 'Operating Systems',
    branch: 'CSE',
    semester: 4,
    year: 2026,
    author_name: 'Ananya Verma',
    tags: ['Processes', 'Paging', 'Deadlock', 'Linux'],
    downloads: 982,
    featured: 1,
    file_orig_name: 'OS_Revision_Handbook.txt',
    preview_points: [
      'Process states, PCB structure & context switching',
      'FCFS, SJF, SRTF, Round Robin & Priority numericals',
      'Mutex, Semaphores, Producer-Consumer & Readers-Writers',
      'Banker’s safety algorithm & deadlock recovery',
      'Paging, TLB Effective Access Time & LRU/Optimal replacement'
    ],
    content: `EFFECTIVE ACCESS TIME (TLB)
EAT = h * (t + m) + (1 - h) * (t + 2m)

4 NECESSARY CONDITIONS FOR DEADLOCK:
1. Mutual Exclusion  2. Hold and Wait  3. No Preemption  4. Circular Wait`
  },
  {
    id: 'seed-note-dbms',
    category: 'notes',
    sub_type: 'Handbook',
    title: 'DBMS — ER Diagrams, Normalization & Transactions',
    description: 'Structured semester notes covering relational algebra, functional dependencies, 1NF–BCNF decomposition, ACID properties, and B+ tree indexing.',
    subject: 'DBMS',
    branch: 'IT',
    semester: 4,
    year: 2025,
    author_name: 'Rohan Patel',
    tags: ['SQL', 'BCNF', 'ACID', 'ER Model'],
    downloads: 1140,
    featured: 1,
    file_orig_name: 'DBMS_Normalization_Transactions.txt',
    preview_points: [
      'ER to Relational schema mapping rules & cardinality ratios',
      'Attribute closure, candidate keys & minimal cover',
      'Lossless join & dependency-preserving 3NF / BCNF decomposition',
      'ACID properties, conflict serializability & 2-Phase Locking',
      'B-Tree vs B+ Tree indexing & hashing overview'
    ],
    content: `NORMAL FORMS QUICK SUMMARY
1NF: Atomic column values only.
2NF: In 1NF + no partial dependency.
3NF: In 2NF + no transitive dependency.
BCNF: Every determinant is a super key.`
  },
  {
    id: 'seed-note-cn',
    category: 'notes',
    sub_type: 'Guide',
    title: 'Computer Networks — OSI, TCP/IP & Subnetting',
    description: 'Comparison tables for OSI vs TCP/IP layers, CRC error detection, sliding window protocols, IPv4 CIDR subnetting tricks, and routing algorithms.',
    subject: 'Computer Networks',
    branch: 'CSE',
    semester: 5,
    year: 2026,
    author_name: 'Meera Nair',
    tags: ['OSI', 'TCP', 'IPv4', 'Subnetting'],
    downloads: 834,
    featured: 0,
    file_orig_name: 'Computer_Networks_Subnetting_Guide.txt',
    preview_points: [
      'Layer-by-layer PDU names, protocols & hardware devices',
      'Stop-and-Wait, Go-Back-N & Selective Repeat efficiency',
      'CIDR subnetting shortcut with solved examples',
      'TCP 3-way handshake, AIMD congestion control & UDP comparison'
    ],
    content: `CIDR QUICK TABLE
/24 = 256 IPs (254 usable) | /25 = 128 IPs | /26 = 64 IPs | /27 = 32 IPs`
  },
  {
    id: 'seed-note-math',
    category: 'notes',
    sub_type: 'Formula Sheet',
    title: 'Engineering Mathematics III — Transforms & Probability',
    description: 'Complete formula booklet covering Laplace transforms, Fourier series, complex analysis, and Binomial, Poisson, and Normal distributions.',
    subject: 'Mathematics',
    branch: 'Common',
    semester: 3,
    year: 2025,
    author_name: 'Priya Deshmukh',
    tags: ['Laplace', 'Fourier', 'Probability'],
    downloads: 1095,
    featured: 0,
    file_orig_name: 'Engg_Math_III_Formula_Sheet.txt',
    preview_points: [
      'Standard Laplace & Inverse Laplace transform pairs',
      'Fourier series for even, odd & half-range functions',
      'Cauchy-Riemann equations & Residue theorem',
      'Distributions mean/variance & hypothesis testing'
    ],
    content: `DISTRIBUTIONS: Binomial (np, npq) | Poisson (lambda, lambda) | Normal (mu, sigma^2)`
  },
  {
    id: 'seed-note-de',
    category: 'notes',
    sub_type: 'Revision Notes',
    title: 'Digital Electronics — K-Maps, Flip-Flops & Counters',
    description: 'Crisp notes on Boolean simplification, Karnaugh maps with don’t-care conditions, multiplexers, excitation tables, and synchronous counters.',
    subject: 'Digital Electronics',
    branch: 'ECE',
    semester: 3,
    year: 2025,
    author_name: 'Kavya Iyer',
    tags: ['K-Map', 'Flip-Flops', 'Counters'],
    downloads: 612,
    featured: 0,
    file_orig_name: 'Digital_Electronics_Notes.txt',
    preview_points: [
      'Number conversions & 2’s complement arithmetic',
      'SOP/POS K-Map minimization up to 5 variables',
      'Half/Full adders, Multiplexers & Decoders',
      'SR, JK, D, T Flip-Flop excitation tables & Mod-N counters'
    ],
    content: `DE MORGAN'S LAWS: (A+B)' = A'.B'  |  (A.B)' = A'+B'`
  },
  {
    id: 'seed-pyq-dsa-2025',
    category: 'pyq',
    sub_type: 'End-Sem',
    title: 'DSA End-Semester Question Paper (2025)',
    description: 'Official-pattern 100-mark exam paper featuring asymptotic proofs, AVL tree insertions, Dijkstra trace, hashing comparison, and 0/1 Knapsack DP.',
    subject: 'DSA',
    branch: 'CSE',
    semester: 3,
    year: 2025,
    author_name: 'Academic Archive',
    tags: ['End-Sem', '2025', 'DSA'],
    downloads: 1560,
    featured: 1,
    file_orig_name: 'DSA_EndSem_PYQ_2025.txt',
    preview_points: [
      'Q1 (10m): Prove 2^(n+1) = O(2^n) and solve T(n) = 2T(n/2) + n.',
      'Q2 (15m): Construct AVL tree for keys 40, 20, 10, 25, 30, 22, 50.',
      'Q3 (15m): Trace Dijkstra shortest path on the 6-vertex weighted graph.',
      'Q4 (10m): Compare linear probing, quadratic probing & chaining.',
      'Q5 (15m): Write bottom-up DP pseudocode for 0/1 Knapsack.'
    ],
    content: `TIME: 3 HOURS | MAX MARKS: 100`
  },
  {
    id: 'seed-pyq-os-2025',
    category: 'pyq',
    sub_type: 'End-Sem',
    title: 'Operating Systems End-Sem Paper (2025)',
    description: 'End-semester question paper with Gantt chart scheduling numericals, Banker’s safety check, FIFO/LRU page replacement, and disk scheduling.',
    subject: 'Operating Systems',
    branch: 'CSE',
    semester: 4,
    year: 2025,
    author_name: 'Academic Archive',
    tags: ['End-Sem', '2025', 'Numericals'],
    downloads: 1020,
    featured: 0,
    file_orig_name: 'OS_EndSem_PYQ_2025.txt',
    preview_points: [
      'Q1: Compare user-level and kernel-level threads.',
      'Q2: Round Robin (q = 3ms) and SRTF average waiting time.',
      'Q3: Banker’s algorithm safe-sequence check.',
      'Q4: Page fault counts for FIFO, LRU, and Optimal replacement.'
    ],
    content: `TIME: 3 HOURS | MAX MARKS: 70`
  },
  {
    id: 'seed-pyq-dbms-2024',
    category: 'pyq',
    sub_type: 'Mid-Sem',
    title: 'DBMS Mid-Semester Paper (2024)',
    description: 'Mid-semester examination covering university ER diagrams, relational algebra expressions, nested SQL queries, and candidate key finding.',
    subject: 'DBMS',
    branch: 'IT',
    semester: 4,
    year: 2024,
    author_name: 'Academic Archive',
    tags: ['Mid-Sem', '2024', 'SQL'],
    downloads: 780,
    featured: 0,
    file_orig_name: 'DBMS_MidSem_PYQ_2024.txt',
    preview_points: [
      'Draw ER diagram for a University Course Registration System.',
      'Write relational algebra queries for 4 nested filters.',
      'Write SQL DDL/DML using GROUP BY, HAVING, and joins.',
      'Find all candidate keys for R(A,B,C,D,E) from given FDs.'
    ],
    content: `TIME: 1.5 HOURS | MAX MARKS: 45`
  },
  {
    id: 'seed-pyq-math-2024',
    category: 'pyq',
    sub_type: 'End-Sem',
    title: 'Engineering Mathematics III End-Sem (2024)',
    description: 'Common-branch exam paper featuring Laplace ODE solutions, Fourier series expansions, Cauchy’s Residue Theorem, and Poisson distribution fitting.',
    subject: 'Mathematics',
    branch: 'Common',
    semester: 3,
    year: 2024,
    author_name: 'Academic Archive',
    tags: ['End-Sem', '2024', 'Common'],
    downloads: 1245,
    featured: 0,
    file_orig_name: 'Engg_Math_III_EndSem_2024.txt',
    preview_points: [
      'Solve y\'\' + 4y = sin(2t), y(0)=0, y\'(0)=1 via Laplace transform.',
      'Find Fourier series expansion of f(x) = x² in (-π, π).',
      'Evaluate contour integral using Cauchy’s Residue Theorem.',
      'Fit a Poisson distribution to the observed frequency table.'
    ],
    content: `TIME: 3 HOURS | MAX MARKS: 100`
  },
  {
    id: 'seed-pyq-cn-2023',
    category: 'pyq',
    sub_type: 'End-Sem',
    title: 'Computer Networks End-Sem Paper (2023)',
    description: 'Past exam paper covering CRC polynomial division, Go-Back-N utilization, IPv4 subnet mask division, and TCP congestion control.',
    subject: 'Computer Networks',
    branch: 'CSE',
    semester: 5,
    year: 2023,
    author_name: 'Academic Archive',
    tags: ['End-Sem', '2023', 'Networking'],
    downloads: 702,
    featured: 0,
    file_orig_name: 'CN_EndSem_PYQ_2023.txt',
    preview_points: [
      'Compute CRC codeword for data 1101011011 and divisor 10011.',
      'Divide 192.168.10.0/24 into 4 equal subnets with host ranges.',
      'Explain TCP slow start, congestion avoidance & fast recovery.',
      'Compare RIP (Distance Vector) vs OSPF (Link State).'
    ],
    content: `TIME: 3 HOURS | MAX MARKS: 70`
  },
  {
    id: 'seed-prac-dbms-file',
    category: 'practicals',
    sub_type: 'Lab Manual',
    title: 'DBMS SQL Practical File — Queries, Views & Triggers',
    description: 'Complete practical file containing aim, schema, queries for joins, subqueries, window functions, stored procedures, triggers, and viva Q&A.',
    subject: 'DBMS',
    branch: 'IT',
    semester: 4,
    year: 2026,
    author_name: 'Neha Bansal',
    tags: ['SQL', 'Lab Manual', 'Viva Q&A'],
    downloads: 1085,
    featured: 1,
    file_orig_name: 'DBMS_SQL_Practical_File.sql',
    preview_points: [
      'DDL constraints: PK, FK, CHECK, UNIQUE & ON DELETE CASCADE',
      'Inner/Outer Joins, CTEs & DENSE_RANK() window queries',
      'Audit log triggers & transaction rollback experiments',
      '20 commonly asked DBMS lab viva questions'
    ],
    code_snippet: `-- Top 2 scoring students per department
WITH ranked_scores AS (
  SELECT d.dept_name, s.full_name, e.marks,
         DENSE_RANK() OVER (PARTITION BY d.dept_id ORDER BY e.marks DESC) AS rnk
  FROM enrollments e
  JOIN students s ON s.student_id = e.student_id
  JOIN departments d ON d.dept_id = s.dept_id
)
SELECT dept_name, full_name, marks
FROM ranked_scores
WHERE rnk <= 2;`
  },
  {
    id: 'seed-prac-os-lab',
    category: 'practicals',
    sub_type: 'Lab Manual',
    title: 'Operating Systems & Linux Lab Manual',
    description: 'Lab experiments covering fork()/exec()/wait(), CPU scheduling simulators, pthread synchronization, page replacement, and essential shell commands.',
    subject: 'Operating Systems',
    branch: 'CSE',
    semester: 4,
    year: 2026,
    author_name: 'Karan Mehta',
    tags: ['Linux', 'Shell', 'Lab Manual'],
    downloads: 790,
    featured: 0,
    file_orig_name: 'OS_Linux_Lab_Manual.txt',
    preview_points: [
      'Process creation, orphan & zombie process demo in C',
      'Round Robin & SRTF scheduling simulation',
      'LRU page replacement hit/miss ratio tracker',
      'Top 30 Linux CLI commands for practical exams'
    ],
    code_snippet: `# Essential Linux Lab Commands
ls -laht                    # Sort files by modified time
grep -rn "pattern" ./src    # Recursive line-numbered search
chmod 755 run.sh            # Make script executable
ps aux | grep node          # Inspect running Node processes`
  },
  {
    id: 'seed-prac-dsa-assign',
    category: 'practicals',
    sub_type: 'Assignment',
    title: 'DSA Graded Assignment 2 — Trees & Graphs Problem Set',
    description: 'Solved assignment worksheet containing 10 medium-level exam and interview problems on binary trees, topological sort, MST, and shortest paths.',
    subject: 'DSA',
    branch: 'CSE',
    semester: 3,
    year: 2026,
    author_name: 'Dev Kulkarni',
    tags: ['Assignment', 'Trees', 'Graphs'],
    downloads: 860,
    featured: 0,
    file_orig_name: 'DSA_Assignment_2_Solved.txt',
    preview_points: [
      'Validate Binary Search Tree using min/max range recursion',
      'Lowest Common Ancestor (LCA) in a binary tree',
      'Detect cycle in directed graph via Kahn’s algorithm',
      'Minimum Spanning Tree using Union-Find (DSU)'
    ],
    content: `1. Balanced Binary Tree -> O(n) bottom-up height check.\n2. Topological Sort -> Kahn's Algorithm (indegree queue).`
  },
  {
    id: 'seed-prac-cn-assign',
    category: 'practicals',
    sub_type: 'Assignment',
    title: 'Computer Networks Assignment — Subnetting & Packet Analysis',
    description: 'Practical assignment template with VLSM subnetting calculations, Wireshark HTTP/DNS capture steps, and TCP handshake analysis checklist.',
    subject: 'Computer Networks',
    branch: 'CSE',
    semester: 5,
    year: 2025,
    author_name: 'Meera Nair',
    tags: ['Assignment', 'Wireshark', 'VLSM'],
    downloads: 540,
    featured: 0,
    file_orig_name: 'CN_Subnetting_Wireshark_Assignment.txt',
    preview_points: [
      'VLSM allocation problem for 4 college departments',
      'Step-by-step Wireshark filter expressions',
      'Annotated SYN -> SYN-ACK -> ACK sequence trace'
    ],
    content: `WIRESHARK FILTERS: dns | http.request | tcp.flags.syn == 1`
  },
  {
    id: 'seed-prac-ece-lab',
    category: 'practicals',
    sub_type: 'Lab Manual',
    title: 'Digital Electronics Lab — IC Pinouts & Truth Tables',
    description: 'Breadboard verification sheet and viva questions for 7400-series logic gates, full adders, multiplexers, decoders, and ripple counters.',
    subject: 'Digital Electronics',
    branch: 'ECE',
    semester: 3,
    year: 2025,
    author_name: 'Ritika Sen',
    tags: ['IC 7400', 'Breadboard', 'Viva'],
    downloads: 465,
    featured: 0,
    file_orig_name: 'Digital_Electronics_Lab_Guide.txt',
    preview_points: [
      '7400 (NAND), 7402 (NOR), 7404 (NOT), 7408 (AND), 7432 (OR), 7486 (XOR)',
      'Full Adder realization using two Half Adders',
      '4:1 Multiplexer & 3:8 Decoder truth tables'
    ],
    content: `Verify VCC (+5V) and GND pins before powering breadboard.`
  },
  {
    id: 'seed-prog-c',
    category: 'programming',
    sub_type: 'Starter Pack',
    title: 'C Programming Essentials — Pointers, Structs & Dynamic Memory',
    description: 'Clean, commented C programs covering pointer arithmetic, dynamic memory with malloc/free, recursion, structures, and file handling for first-year labs.',
    subject: 'C Programming',
    branch: 'Common',
    semester: 1,
    year: 2026,
    language: 'C',
    author_name: 'Sanya Arora',
    tags: ['C', 'Pointers', 'First Year', 'File I/O'],
    downloads: 1380,
    featured: 0,
    file_orig_name: 'c_programming_essentials.c',
    preview_points: [
      'Safe malloc()/calloc()/free() heap allocation patterns',
      'Pointer-to-struct passing & array traversal',
      'Recursion exercises: Fibonacci, GCD, Towers of Hanoi'
    ],
    code_snippet: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int roll;
    char name[40];
    float gpa;
} Student;

int main(void) {
    int n = 2;
    Student *list = calloc(n, sizeof(Student));
    if (!list) return 1;

    list[0] = (Student){101, "Aarav", 9.1f};
    list[1] = (Student){102, "Ananya", 9.4f};

    for (int i = 0; i < n; i++) {
        printf("%d | %s | GPA: %.1f\\n", list[i].roll, list[i].name, list[i].gpa);
    }

    free(list);
    return 0;
}`
  },
  {
    id: 'seed-prog-cpp',
    category: 'programming',
    sub_type: 'DSA Kit',
    title: 'C++ STL & Graph Algorithms Handbook',
    description: 'Ready-to-compile C++ templates for vectors, priority queues, hash maps, BFS/DFS, Dijkstra shortest path, binary search on answer, and 0/1 Knapsack.',
    subject: 'DSA',
    branch: 'CSE',
    semester: 3,
    year: 2026,
    language: 'C++',
    author_name: 'Dev Kulkarni',
    tags: ['C++', 'STL', 'Dijkstra', 'Competitive'],
    downloads: 1490,
    featured: 1,
    file_orig_name: 'cpp_dijkstra_and_stl.cpp',
    preview_points: [
      'Fast I/O setup & STL container time-complexity chart',
      'Min-heap Dijkstra shortest path algorithm',
      'Custom comparator lambdas & sliding window template'
    ],
    code_snippet: `#include <bits/stdc++.h>
using namespace std;

vector<int> dijkstra(int V, vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(V, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`
  },
  {
    id: 'seed-prog-java',
    category: 'programming',
    sub_type: 'OOP Guide',
    title: 'Java OOP, Collections & Multithreading Reference',
    description: 'Practical Java snippets covering encapsulation, interfaces, Streams & Lambdas, HashMap sorting, exception handling, and thread synchronization.',
    subject: 'OOP / Java',
    branch: 'IT',
    semester: 4,
    year: 2026,
    language: 'Java',
    author_name: 'Aditya Menon',
    tags: ['Java', 'OOP', 'Streams', 'Threads'],
    downloads: 940,
    featured: 0,
    file_orig_name: 'JavaOopCollections.java',
    preview_points: [
      'Abstract classes vs interfaces with clean examples',
      'Java Collections: ArrayList, HashMap, TreeSet, PriorityQueue',
      'try-with-resources & synchronized thread safety'
    ],
    code_snippet: `import java.util.*;

public class JavaOopCollections {
    public static Map<String, Integer> wordCount(String text) {
        Map<String, Integer> freq = new LinkedHashMap<>();
        for (String w : text.toLowerCase().split("\\\\W+")) {
            if (!w.isEmpty()) freq.put(w, freq.getOrDefault(w, 0) + 1);
        }
        return freq;
    }

    public static void main(String[] args) {
        System.out.println(wordCount("CampusHub keeps study notes and lab notes organized"));
    }
}`
  },
  {
    id: 'seed-prog-python',
    category: 'programming',
    sub_type: 'Data & ML',
    title: 'Python for Automation, Data Analysis & ML Pipelines',
    description: 'Clean Python recipes covering list comprehensions, JSON/CSV file parsing, NumPy/Pandas basics, and leak-free scikit-learn model pipelines.',
    subject: 'Machine Learning',
    branch: 'CSE',
    semester: 6,
    year: 2026,
    language: 'Python',
    author_name: 'Ishaan Gupta',
    tags: ['Python', 'Pandas', 'ML', 'scikit-learn'],
    downloads: 1125,
    featured: 0,
    file_orig_name: 'python_ml_pipeline.py',
    preview_points: [
      'Pythonic data structures, decorators & dataclasses',
      'Cleaning CSV datasets cleanly using Pandas',
      'End-to-end Pipeline with StandardScaler & LogisticRegression'
    ],
    code_snippet: `from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression(max_iter=1000))
])
pipe.fit(X_train, y_train)
print(classification_report(y_test, pipe.predict(X_test)))`
  },
  {
    id: 'seed-prog-webdev',
    category: 'programming',
    sub_type: 'Full-Stack',
    title: 'Web Development Starter — Fetch API, Async JS & Express',
    description: 'Modern web engineering patterns covering responsive Tailwind CSS grids, debounced search, async/await API helpers, and Express REST endpoints.',
    subject: 'Web Development',
    branch: 'IT',
    semester: 5,
    year: 2026,
    language: 'Web Development',
    author_name: 'Tanvi Kapoor',
    tags: ['HTML', 'Tailwind', 'JavaScript', 'Express'],
    downloads: 1215,
    featured: 0,
    file_orig_name: 'webdev_async_helpers.js',
    preview_points: [
      'Reusable JSON Fetch wrapper with credentials & error parsing',
      'Debounced live search input pattern',
      'Express.js REST CRUD pattern with parameterized SQL'
    ],
    code_snippet: `// Reusable async API helper with credentials & clean error handling
export async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}`
  }
];

function buildSeedFileContent(item) {
  const lines = [
    '====================================================================',
    'CAMPUSHUB — ALL RESOURCES IN ONE PLACE',
    '====================================================================',
    `Title:       ${item.title}`,
    `Category:    ${item.category.toUpperCase()}${item.sub_type ? ` (${item.sub_type})` : ''}`,
    `Subject:     ${item.subject}`,
    `Branch:      ${item.branch} | Semester: ${item.semester} | Year: ${item.year || 'N/A'}`,
    item.language ? `Language:    ${item.language}` : null,
    `Contributor: ${item.author_name}`,
    '--------------------------------------------------------------------',
    '',
    'OVERVIEW',
    item.description,
    ''
  ].filter((l) => l !== null);

  if (item.preview_points?.length) {
    lines.push('HIGHLIGHTS / QUESTIONS');
    item.preview_points.forEach((p, idx) => lines.push(`${idx + 1}. ${p}`));
    lines.push('');
  }
  if (item.content) {
    lines.push('NOTES & SUMMARY', item.content, '');
  }
  if (item.code_snippet) {
    lines.push('SOURCE CODE', '--------------------------------------------------------------------', item.code_snippet, '');
  }
  lines.push('--------------------------------------------------------------------', 'Served directly by CampusHub Node.js + Express + SQLite backend.');
  return lines.join('\n');
}

function seedDatabase() {
  const db = getDb();
  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO resources (
      id, owner_id, author_name, category, sub_type, title, description,
      subject, branch, semester, year, language, tags, preview_points,
      code_snippet, file_disk_name, file_orig_name, file_mime, file_size,
      downloads, featured
    ) VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let inserted = 0;
  for (const item of SAMPLE_RESOURCES) {
    const diskRelPath = `seed/${item.file_orig_name}`;
    const absPath = path.join(SEED_UPLOADS_DIR, item.file_orig_name);
    const fileBody = item.code_snippet && /\.(c|cpp|java|py|js|sql)$/i.test(item.file_orig_name)
      ? `/* ${item.title} — CampusHub Sample Resource */\n\n${item.code_snippet}\n`
      : buildSeedFileContent(item);

    if (!fs.existsSync(absPath)) {
      fs.writeFileSync(absPath, fileBody, 'utf8');
    }

    const size = Buffer.byteLength(fileBody, 'utf8');
    const mime = item.file_orig_name.endsWith('.sql') ? 'application/sql' : 'text/plain; charset=utf-8';

    const info = insertStmt.run(
      item.id, item.author_name, item.category, item.sub_type || '', item.title,
      item.description, item.subject, item.branch, item.semester, item.year || 2026,
      item.language || null, JSON.stringify(item.tags || []), JSON.stringify(item.preview_points || []),
      item.code_snippet || null, diskRelPath, item.file_orig_name, mime, size,
      item.downloads || 0, item.featured ? 1 : 0
    );
    inserted += info.changes;
  }

  if (inserted > 0) {
    console.log(`[CampusHub] Seeded ${inserted} sample academic resources into SQLite.`);
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };
