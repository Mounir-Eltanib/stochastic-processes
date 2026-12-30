window.TIMINGS = {
 "intro": {
  "dur": 12.0,
  "marks": {
   "title": 0.102,
   "paths": 5.638
  },
  "cues": [
   [
    0.102,
    "Meet stochastic processes: a collection of random variables indexed by time."
   ],
   [
    5.638,
    "At every moment t, the value is still random, but across time, each outcome is a whole curve."
   ]
  ]
 },
 "stock": {
  "dur": 17.88,
  "marks": {
   "fix": 0.102,
   "allt": 11.979
  },
  "cues": [
   [
    0.102,
    "Suppose S of t is a company's stock price, starting now at t equals zero."
   ],
   [
    5.586,
    "Fix one time, t one: S of t one is a single random variable with its own distribution."
   ],
   [
    11.979,
    "Do this for every time t and you get the whole process, written as the collection S of t."
   ]
  ]
 },
 "sample": {
  "dur": 13.872,
  "marks": {
   "outcomes": 0.102,
   "curves": 7.318
  },
  "cues": [
   [
    0.102,
    "Formally, an outcome s of the experiment is not one number; it is a whole time function, x of t comma s."
   ],
   [
    7.318,
    "Pick an outcome from the sample space and you get one sample function: one possible history of the process."
   ]
  ]
 },
 "classify": {
  "dur": 13.68,
  "marks": {
   "cont": 0.102,
   "disc": 7.214
  },
  "cues": [
   [
    0.102,
    "Time can be continuous, like the temperature in a city measured over hours, indexed by an interval of the real line."
   ],
   [
    7.214,
    "Or time can be discrete, like a count recorded at each step n: a random sequence, X sub n."
   ]
  ]
 },
 "mean": {
  "dur": 19.152,
  "marks": {
   "example": 6.51,
   "meanline": 14.102
  },
  "cues": [
   [
    0.102,
    "The mean function is the expected value at each time: mu sub X of t equals E of X of t."
   ],
   [
    6.51,
    "Take X of t equals A plus B t, where A and B are independent normal variables, each with mean one and variance one."
   ],
   [
    14.102,
    "Its mean is one plus t, a straight line that the sample paths fan around."
   ]
  ]
 },
 "q1": {
  "dur": 6.024,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "For that same process, what is the mean at t equals two?"
   ]
  ]
 },
 "autocorr": {
  "dur": 17.88,
  "marks": {
   "def": 0.102,
   "cov": 11.497
  },
  "cues": [
   [
    0.102,
    "Autocorrelation measures how similar two observations of the same process are at times t and s."
   ],
   [
    6.302,
    "It is R sub X X of t comma s equals E of X of t times X of s."
   ],
   [
    11.497,
    "Subtract the product of the means and you get the autocovariance, C sub X X of t comma s."
   ]
  ]
 },
 "autocorr_eg": {
  "dur": 20.952,
  "marks": {
   "multiply": 0.102,
   "numbers": 10.859
  },
  "cues": [
   [
    0.102,
    "For X of t equals A plus B t, take t equals one and s equals two."
   ],
   [
    5.365,
    "Expanding X one times X two gives A squared plus three A B plus two B squared."
   ],
   [
    10.859,
    "Its expectation is two plus three plus four, which is nine."
   ],
   [
    15.208,
    "The means are two and three, so the autocovariance is nine minus six, equal to three."
   ]
  ]
 },
 "cross": {
  "dur": 19.08,
  "marks": {
   "orth": 0.102,
   "indep": 12.279
  },
  "cues": [
   [
    0.102,
    "Two processes on the same space have a cross-correlation, R sub X Y of t comma s equals E of X of t times Y of s."
   ],
   [
    7.747,
    "If it is zero for all t and s, the processes are orthogonal."
   ],
   [
    12.279,
    "If they are independent, it factors into the product of the means; subtracting that gives the cross-covariance."
   ]
  ]
 },
 "stationarity": {
  "dur": 18.744,
  "marks": {
   "sss": 0.102,
   "wss": 10.846
  },
  "cues": [
   [
    0.102,
    "Stationarity means the statistics do not change when you shift time."
   ],
   [
    4.779,
    "Strict-sense stationarity requires every joint distribution to be unchanged by a time shift."
   ],
   [
    10.846,
    "Wide-sense stationarity asks only for a constant mean and an autocorrelation that depends on the lag, tau equals t minus s."
   ]
  ]
 },
 "wss_eg": {
  "dur": 19.416,
  "marks": {
   "phase": 0.102,
   "meanzero": 9.102,
   "acf": 12.878
  },
  "cues": [
   [
    0.102,
    "A classic wide-sense stationary example is X of t equals a cosine of omega t plus Theta, with Theta uniform between minus pi and pi."
   ],
   [
    9.102,
    "Averaging over the random phase gives a mean of zero."
   ],
   [
    12.878,
    "The autocorrelation is a squared over two times cosine of omega tau, a function of the lag alone."
   ]
  ]
 },
 "q2": {
  "dur": 9.336,
  "marks": {},
  "cues": [
   [
    0.102,
    "Second quick check."
   ],
   [
    2.292,
    "If a zero-mean wide-sense stationary process has autocorrelation four cosine of two tau, what is its variance?"
   ]
  ]
 },
 "props": {
  "dur": 17.376,
  "marks": {
   "even": 0.102,
   "bound": 11.328
  },
  "cues": [
   [
    0.102,
    "For every wide-sense stationary process, the autocorrelation at zero lag is the mean-square value, E of X squared."
   ],
   [
    7.578,
    "It is even: R of minus tau equals R of tau."
   ],
   [
    11.328,
    "Its magnitude never exceeds R of zero, and the variance is R of zero minus the mean squared."
   ]
  ]
 },
 "final1": {
  "dur": 14.376,
  "marks": {
   "practice": 0.102
  },
  "cues": [
   [
    0.102,
    "Full practice."
   ],
   [
    2.07,
    "Let X of t equal A cosine t plus B sine t, where A and B are independent with mean zero and variance one."
   ],
   [
    9.453,
    "Is the process wide-sense stationary, and what is its autocorrelation?"
   ]
  ]
 },
 "finish": {
  "dur": 8.184,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "You have met sample functions, the mean and correlation functions, and the two kinds of stationarity."
   ]
  ]
 }
};
