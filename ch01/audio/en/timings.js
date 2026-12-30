window.TIMINGS = {
 "intro": {
  "dur": 13.992,
  "marks": {
   "title": 0.102
  },
  "cues": [
   [
    0.102,
    "Chapter one: random variables and probability distributions."
   ],
   [
    4.805,
    "We turn outcomes of an experiment into numbers, then describe those numbers with a probability function, a cumulative curve, a mean and a variance."
   ]
  ]
 },
 "rv": {
  "dur": 19.656,
  "marks": {
   "map": 0.102,
   "assign": 8.164
  },
  "cues": [
   [
    0.102,
    "Toss a fair coin twice."
   ],
   [
    2.539,
    "The sample space has four outcomes: H H, H T, T H and T T."
   ],
   [
    8.164,
    "Define X as the number of heads."
   ],
   [
    11.068,
    "We assign two to H H, one to H T and T H, and zero to T T."
   ],
   [
    15.312,
    "X is a random variable: a function from outcomes to numbers."
   ]
  ]
 },
 "pmf": {
  "dur": 20.328,
  "marks": {
   "pmf": 0.102,
   "rules": 6.471,
   "table": 14.141
  },
  "cues": [
   [
    0.102,
    "For a discrete random variable, the probability function f of x gives P of X equals x."
   ],
   [
    6.471,
    "It must satisfy two rules: f of x is never negative, and the probabilities over all possible values add up to one."
   ],
   [
    14.141,
    "Here, f of zero is one quarter, f of one is one half, and f of two is one quarter."
   ]
  ]
 },
 "cdf": {
  "dur": 20.16,
  "marks": {
   "def": 0.102,
   "stairs": 6.953,
   "props": 15.807
  },
  "cues": [
   [
    0.102,
    "The cumulative distribution function, or C D F, is F of x equals P of X is at most x."
   ],
   [
    6.953,
    "Add the bars from left to right: before zero F is zero; at zero it jumps to one quarter; at one it jumps to three quarters; at two it reaches one."
   ],
   [
    15.807,
    "So F is nondecreasing, starts at zero and ends at one."
   ]
  ]
 },
 "q1": {
  "dur": 8.256,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "For the two-coin variable X, what is the probability that X is greater than zero and at most one?"
   ]
  ]
 },
 "mean": {
  "dur": 22.776,
  "marks": {
   "mean": 0.102,
   "coins": 6.484,
   "var": 14.596
  },
  "cues": [
   [
    0.102,
    "The mean, or expected value, is a weighted average: mu equals the sum of x times f of x."
   ],
   [
    6.484,
    "For our two-coin variable, that is zero times one quarter, plus one times one half, plus two times one quarter, which equals one."
   ],
   [
    14.596,
    "The variance is the mean squared distance from mu: E of X squared minus mu squared, here one and a half minus one, equal to one half."
   ]
  ]
 },
 "calls": {
  "dur": 25.248,
  "marks": {
   "pmf": 0.102,
   "e": 9.544,
   "v": 17.279
  },
  "cues": [
   [
    0.102,
    "Now take the number N of voice calls in an experiment, with P of N equals zero is point two, N equals one is point seven, and N equals two is point one."
   ],
   [
    9.544,
    "Its mean is zero point two times zero plus zero point seven times one plus zero point one times two, which is zero point nine."
   ],
   [
    17.279,
    "The second moment is one point one, so the variance is one point one minus zero point nine squared, equal to zero point two nine."
   ]
  ]
 },
 "continuous": {
  "dur": 21.696,
  "marks": {
   "pdf": 0.102,
   "area": 6.328,
   "point": 13.138
  },
  "cues": [
   [
    0.102,
    "A continuous random variable is described by a probability density function, f of x."
   ],
   [
    6.328,
    "Probability is the area under the density: the total area is one, and f of x is never negative."
   ],
   [
    13.138,
    "Because a single point has zero width, the probability that X equals any exact value is zero; only intervals carry probability."
   ]
  ]
 },
 "teller": {
  "dur": 20.592,
  "marks": {
   "uniform": 0.102,
   "ramp": 7.734,
   "prob": 13.997
  },
  "cues": [
   [
    0.102,
    "A bank teller serves a customer in T minutes, uniformly between two and eight minutes: f of t equals one sixth there."
   ],
   [
    7.734,
    "Integrating builds a straight-line C D F from zero at t equals two to one at t equals eight."
   ],
   [
    13.997,
    "The chance of being served in under five minutes is the area from two to five: three sixths, or one half."
   ]
  ]
 },
 "q2": {
  "dur": 10.464,
  "marks": {},
  "cues": [
   [
    0.102,
    "Second quick check."
   ],
   [
    2.292,
    "A random variable has C D F F of x equals A times x minus two for x between two and six."
   ],
   [
    8.776,
    "What is A?"
   ]
  ]
 },
 "pdf_norm": {
  "dur": 17.712,
  "marks": {
   "curve": 0.102,
   "normalise": 6.289,
   "tail": 11.927
  },
  "cues": [
   [
    0.102,
    "Take a density f of x equals A times two x minus x squared on the interval from zero to two."
   ],
   [
    6.289,
    "The area under two x minus x squared is four thirds, so A equals three quarters."
   ],
   [
    11.927,
    "The probability that X exceeds one is the area from one to two, which is one half."
   ]
  ]
 },
 "survival": {
  "dur": 16.584,
  "marks": {
   "exp": 0.102,
   "k": 7.474,
   "tail": 11.641
  },
  "cues": [
   [
    0.102,
    "Finally, an exponential C D F: F of y equals K times one minus e to the minus two y for y at least zero."
   ],
   [
    7.474,
    "Since F must tend to one as y grows, K equals one."
   ],
   [
    11.641,
    "The right-hand tail, P of Y greater than two, is e to the minus four."
   ]
  ]
 },
 "final1": {
  "dur": 13.824,
  "marks": {},
  "cues": [
   [
    0.102,
    "Full practice."
   ],
   [
    2.07,
    "A continuous random variable has density f of x equals c times x on the interval from zero to four, and zero elsewhere."
   ],
   [
    9.987,
    "What is c, and what is P of X greater than two?"
   ]
  ]
 },
 "finish": {
  "dur": 10.2,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "You can now read a probability function and a density, build a C D F, and compute means, variances and tail probabilities."
   ]
  ]
 }
};
