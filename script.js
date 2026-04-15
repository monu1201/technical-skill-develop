const tabData = {
    'code-analysis': {
        title: 'Code Analysis',
        subtitle: 'Find bugs, get optimal solutions, and improve code quality.'
    },
    'resume-analysis': {
        title: 'Resume Analysis',
        subtitle: 'Optimize for ATS, find missing keywords, and get project ideas.'
    },
    'dsa-generation': {
        title: 'DSA Generation',
        subtitle: 'Generate interview problems, constraints, and C++ solutions.'
    },
    'skill-teaching': {
        title: 'Skill Teaching',
        subtitle: 'Learn new technical concepts simply, with analogies and code examples.'
    }
};

document.querySelectorAll('.nav-item').forEach(button => {
    button.addEventListener('click', (e) => {
        // Remove active class from all buttons
        document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        e.currentTarget.classList.add('active');

        // Hide all tab panes
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
            pane.classList.remove('fade-in');
        });

        // Show selected tab pane
        const targetId = e.currentTarget.getAttribute('data-target');
        const targetPane = document.getElementById(targetId);
        targetPane.classList.add('active');
        
        // Trigger reflow to restart animation
        void targetPane.offsetWidth;
        targetPane.classList.add('fade-in');

        // Update Header matching structured intent
        const headerInfo = tabData[targetId];
        document.getElementById('page-title').innerText = headerInfo.title;
        document.getElementById('page-subtitle').innerText = headerInfo.subtitle;

        // Hide output and clear old data when switching tabs
        document.getElementById('output-area').classList.add('hidden');
    });
});

function clearOutput() {
    document.getElementById('output-area').classList.add('hidden');
}

function processRequest(type) {
    const outputArea = document.getElementById('output-area');
    const loadingSpinner = document.getElementById('loading-spinner');
    const resultContent = document.getElementById('result-content');

    // Show output area and loading spinner
    outputArea.classList.remove('hidden');
    
    // Smooth scroll to output
    outputArea.scrollIntoView({ behavior: 'smooth', block: 'end' });

    loadingSpinner.classList.remove('hidden');
    resultContent.innerHTML = '';

    // Simulate Network Request / AI Processing delay
    setTimeout(() => {
        loadingSpinner.classList.add('hidden');
        displayResult(type);
    }, 1800);
}

function displayResult(type) {
    const resultContent = document.getElementById('result-content');
    let html = '';

    // Generate response matching the specific output format described in instructions
    switch(type) {
        case 'code-analysis':
            html = `
                <ul>
                    <li><strong>Summary:</strong> The provided Code snippet attempts to find the maximum element in an array, but contains a logic error inside the loop condition that causes an Index Out of Bounds Exception.</li>
                    <li><strong>Bugs/Issues:</strong> Loop iterates until <code>i &lt;= arr.length</code> instead of <code>i &lt; arr.length</code>. The final iteration accesses an undefined element.</li>
                    <li><strong>Complexity:</strong> Time Complexity: O(N) where N is the length of array. Space Complexity: O(1).</li>
                    <li><strong>Optimized Approach:</strong> Correct the loop boundary condition. Using modern JS methods like <code>Math.max(...arr)</code> could also simplify the solution.</li>
                    <li><strong>Improved Code:</strong></li>
                </ul>
                <pre><code>function findMax(arr) {
  if (arr.length === 0) return null;
  let max = arr[0];
  // Fixed boundary condition
  for (let i = 1; i &lt; arr.length; i++) {
    if (arr[i] &gt; max) {
      max = arr[i];
    }
  }
  return max;
}</code></pre>
                <ul>
                    <li><strong>Best Practices:</strong> Always add boundary checks for empty arrays before processing. Use <code>let</code> conservatively and prefer <code>const</code> unless reassignment is needed.</li>
                </ul>
            `;
            break;
        case 'resume-analysis':
            html = `
                <ul>
                    <li><strong>ATS Score:</strong> 74/100</li>
                    <li><strong>Missing Keywords:</strong> CI/CD Pipelines, GraphQL, Docker, Automated Testing (Jest/Cypress).</li>
                    <li><strong>Weak Areas:</strong> The "Experience" section lacks quantifiable achievements. Responsibilities are listed but business impact is missing.</li>
                    <li><strong>Section-wise Improvements:</strong> 
                        <br>- <em>Skills:</em> Reorganize into categories (Frontend, Backend, Tools) for better parsing.
                        <br>- <em>Experience:</em> Focus on the STAR method (Situation, Task, Action, Result).
                    </li>
                    <li><strong>Suggested Bullet Points:</strong>
                        <br>- "Engineered a scalable React frontend, reducing page load times by 35% using lazy loading and code splitting."
                        <br>- "Architected RESTful APIs in Node.js serving 10,000+ daily active users with 99.9% uptime."
                    </li>
                    <li><strong>Recommended Projects:</strong> Build a Full-Stack SaaS application implementing Role-Based Access Control and Stripe payments to demonstrate end-to-end architecture skills.</li>
                </ul>
            `;
            break;
        case 'dsa-generation':
            html = `
                <ul>
                    <li><strong>Problem:</strong> Longest Substring Without Repeating Characters</li>
                    <li><strong>Input:</strong> s = "abcabcbb"</li>
                    <li><strong>Output:</strong> 3</li>
                    <li><strong>Constraints:</strong> 
                        <br>• 0 &lt;= s.length &lt;= 5 * 10^4
                        <br>• <code>s</code> consists of English letters, digits, symbols and spaces.
                    </li>
                    <li><strong>Examples:</strong> 
                        <br>Input: s = "bbbbb" | Output: 1 (Explanation: The answer is "b")
                        <br>Input: s = "pwwkew" | Output: 3 (Explanation: The answer is "wke")
                    </li>
                    <li><strong>Approach:</strong> Use a Sliding Window with a Hash Set. We use two pointers, <code>left</code> and <code>right</code>. As we expand <code>right</code>, if the character is in the set, we incrementally remove characters from the <code>left</code> until the duplicate is gone. We update the max length at each step.</li>
                    <li><strong>Code:</strong></li>
                </ul>
                <pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;unordered_set&gt;
#include &lt;algorithm&gt;

using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_set&lt;char&gt; charSet;
        int left = 0;
        int maxLength = 0;
        
        for (int right = 0; right &lt; s.length(); right++) {
            while (charSet.find(s[right]) != charSet.end()) {
                charSet.erase(s[left]);
                left++;
            }
            charSet.insert(s[right]);
            maxLength = max(maxLength, right - left + 1);
        }
        
        return maxLength;
    }
};</code></pre>
            `;
            break;
        case 'skill-teaching':
            html = `
                <ul>
                    <li><strong>Explanation:</strong> Docker is a tool designed to make it easier to create, deploy, and run applications by using containers. Containers allow a developer to package up an application with all of the parts it needs, such as libraries and other dependencies, and ship it all out as one package.</li>
                    <li><strong>Example:</strong> Think of Docker like shipping containers. In the past, companies shipped goods in boxes of all sizes, which was a nightmare to pack into a ship. Standard shipping containers solved this: you just load a standard box, and the ship doesn't care if it holds cars or corn. Docker does exactly this but for software. It creates a standardized box (container) that runs seamlessly on any server, laptop, or cloud.</li>
                    <li><strong>Code:</strong></li>
                </ul>
                <pre><code># A simple Dockerfile for a Node.js Application
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

# Expose port and define runtime command
EXPOSE 3000
CMD ["npm", "start"]</code></pre>
                <ul>
                    <li><strong>Practice Questions:</strong>
                        <br>1. What is the difference between a Docker Image and a Docker Container?
                        <br>2. How do you map a port from your host machine to a Docker container using the CLI?
                        <br>3. Explain the purpose of a <code>.dockerignore</code> file.
                    </li>
                </ul>
            `;
            break;
    }

    resultContent.innerHTML = html;
}
