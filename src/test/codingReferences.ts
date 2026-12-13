// Reference solutions used ONLY by tests, to prove every expected answer in the problem bank is right.
// (Kept out of src/lib so they are never shipped to users.)
export const REFERENCES: Record<string, { js: string; py: string }> = {
  "two-sum": {
    js: `function twoSum(nums, target){ const m=new Map(); for(let i=0;i<nums.length;i++){ if(m.has(target-nums[i])) return [m.get(target-nums[i]), i]; m.set(nums[i], i);} }`,
    py: `def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n`,
  },
  "valid-parentheses": {
    js: `function isValid(s){ const st=[]; const p={')':'(',']':'[','}':'{'}; for(const c of s){ if(p[c]){ if(st.pop()!==p[c]) return false;} else st.push(c);} return st.length===0; }`,
    py: `def is_valid(s):\n    st = []\n    p = {')': '(', ']': '[', '}': '{'}\n    for c in s:\n        if c in p:\n            if not st or st.pop() != p[c]:\n                return False\n        else:\n            st.append(c)\n    return not st\n`,
  },
  "valid-palindrome": {
    js: `function isPalindrome(s){ const t=s.toLowerCase().replace(/[^a-z0-9]/g,''); return t===[...t].reverse().join(''); }`,
    py: `def is_palindrome(s):\n    t = [c.lower() for c in s if c.isalnum()]\n    return t == t[::-1]\n`,
  },
  "maximum-subarray": {
    js: `function maxSubArray(nums){ let best=nums[0], cur=nums[0]; for(let i=1;i<nums.length;i++){ cur=Math.max(nums[i],cur+nums[i]); best=Math.max(best,cur);} return best; }`,
    py: `def max_sub_array(nums):\n    best = cur = nums[0]\n    for n in nums[1:]:\n        cur = max(n, cur + n)\n        best = max(best, cur)\n    return best\n`,
  },
  "merge-intervals": {
    js: `function merge(iv){ iv=[...iv].sort((a,b)=>a[0]-b[0]); const out=[]; for(const [s,e] of iv){ if(out.length && s<=out[out.length-1][1]) out[out.length-1][1]=Math.max(out[out.length-1][1],e); else out.push([s,e]); } return out; }`,
    py: `def merge(intervals):\n    out = []\n    for s, e in sorted(intervals):\n        if out and s <= out[-1][1]:\n            out[-1][1] = max(out[-1][1], e)\n        else:\n            out.append([s, e])\n    return out\n`,
  },
  "longest-substring": {
    js: `function lengthOfLongestSubstring(s){ const last=new Map(); let l=0,best=0; for(let r=0;r<s.length;r++){ if(last.has(s[r]) && last.get(s[r])>=l) l=last.get(s[r])+1; last.set(s[r],r); best=Math.max(best,r-l+1);} return best; }`,
    py: `def length_of_longest_substring(s):\n    last = {}\n    l = best = 0\n    for r, c in enumerate(s):\n        if c in last and last[c] >= l:\n            l = last[c] + 1\n        last[c] = r\n        best = max(best, r - l + 1)\n    return best\n`,
  },
  "binary-search": {
    js: `function search(nums,t){ let lo=0,hi=nums.length-1; while(lo<=hi){ const m=(lo+hi)>>1; if(nums[m]===t) return m; if(nums[m]<t) lo=m+1; else hi=m-1;} return -1; }`,
    py: `def search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        m = (lo + hi) // 2\n        if nums[m] == target:\n            return m\n        if nums[m] < target:\n            lo = m + 1\n        else:\n            hi = m - 1\n    return -1\n`,
  },
  "group-anagrams": {
    js: `function groupAnagrams(strs){ const m=new Map(); for(const s of strs){ const k=[...s].sort().join(''); if(!m.has(k)) m.set(k,[]); m.get(k).push(s);} return [...m.values()]; }`,
    py: `def group_anagrams(strs):\n    m = {}\n    for s in strs:\n        m.setdefault(''.join(sorted(s)), []).append(s)\n    return list(m.values())\n`,
  },
  "climbing-stairs": {
    js: `function climbStairs(n){ let a=1,b=1; for(let i=2;i<=n;i++){ [a,b]=[b,a+b]; } return b; }`,
    py: `def climb_stairs(n):\n    a, b = 1, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n`,
  },
  "product-except-self": {
    js: `function productExceptSelf(nums){ const n=nums.length, out=new Array(n).fill(1); let l=1; for(let i=0;i<n;i++){ out[i]=l; l*=nums[i]; } let r=1; for(let i=n-1;i>=0;i--){ out[i]*=r; r*=nums[i]; } return out; }`,
    py: `def product_except_self(nums):\n    n = len(nums)\n    out = [1] * n\n    l = 1\n    for i in range(n):\n        out[i] = l\n        l *= nums[i]\n    r = 1\n    for i in range(n - 1, -1, -1):\n        out[i] *= r\n        r *= nums[i]\n    return out\n`,
  },
};

// Plausible-but-wrong solutions that the hidden tests MUST catch.
export const WRONG: Record<string, string> = {
  "maximum-subarray": `function maxSubArray(nums){ let best=0, cur=0; for(const n of nums){ cur=Math.max(0,cur+n); best=Math.max(best,cur);} return best; }`, // fails when all numbers are negative
  "longest-substring": `function lengthOfLongestSubstring(s){ const last=new Map(); let l=0,best=0; for(let r=0;r<s.length;r++){ if(last.has(s[r])) l=last.get(s[r])+1; last.set(s[r],r); best=Math.max(best,r-l+1);} return best; }`, // l moves backwards on "abba"
  "valid-parentheses": `function isValid(s){ return (s.match(/\\(/g)||[]).length===(s.match(/\\)/g)||[]).length; }`,
  "climbing-stairs": `function climbStairs(n){ return n<=2?n:climbStairs(n-1)+climbStairs(n-2); }`, // correct but exponential: must time out on n=38 in real runner
};
