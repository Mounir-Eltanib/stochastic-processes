window.TIMINGS = {
 "intro": {
  "dur": 13.104,
  "marks": {
   "title": 0.102
  },
  "cues": [
   [
    0.102,
    "Chapter three: joint expectation, covariance, correlation and moment generating functions."
   ],
   [
    6.458,
    "These tools measure how two random variables move together, and turn sums and moments into clean algebra."
   ]
  ]
 },
 "joint_expect": {
  "dur": 17.448,
  "marks": {
   "def": 0.102,
   "linear": 10.039
  },
  "cues": [
   [
    0.102,
    "For any function g of two variables, its expectation is a weighted double sum in the discrete case, or a double integral with the joint density in the continuous case."
   ],
   [
    10.039,
    "Expectation is linear: E of X plus Y always equals E of X plus E of Y, even when X and Y are dependent."
   ]
  ]
 },
 "cov": {
  "dur": 18.288,
  "marks": {
   "def": 0.102,
   "sign": 9.57
  },
  "cues": [
   [
    0.102,
    "Covariance measures joint spread: Cov of X and Y equals E of the product of their deviations, which simplifies to E of X Y minus E of X times E of Y."
   ],
   [
    9.57,
    "It is positive when the variables tend to rise together, negative when one rises as the other falls, and zero when there is no linear association."
   ]
  ]
 },
 "properties": {
  "dur": 17.376,
  "marks": {
   "self": 0.102,
   "sum": 11.315
  },
  "cues": [
   [
    0.102,
    "Covariance has tidy rules: Cov of X with X is Var of X; independent variables have covariance zero; and scaling X and Y by a and c multiplies the covariance by a c."
   ],
   [
    11.315,
    "For a sum, Var of X plus Y is Var of X plus Var of Y plus two Cov of X and Y."
   ]
  ]
 },
 "corr": {
  "dur": 18.768,
  "marks": {
   "def": 0.102,
   "bound": 9.727
  },
  "cues": [
   [
    0.102,
    "Because covariance depends on units, the correlation coefficient divides by the standard deviations: rho equals Cov of X and Y over sigma X sigma Y."
   ],
   [
    9.727,
    "It always lies between minus one and one."
   ],
   [
    13.06,
    "Zero means uncorrelated; plus or minus one means an exact linear relationship."
   ]
  ]
 },
 "ex126": {
  "dur": 22.728,
  "marks": {
   "density": 0.102,
   "moments": 5.469,
   "cov": 13.451
  },
  "cues": [
   [
    0.102,
    "Take the joint density f of x comma y equals x plus y on the unit square."
   ],
   [
    5.469,
    "Integration gives E of X equals seven twelfths, by symmetry E of Y equals seven twelfths, and E of X Y equals one third."
   ],
   [
    13.451,
    "So the covariance is one third minus forty-nine over one hundred forty-four, which is minus one over one hundred forty-four, and rho is minus one over eleven."
   ]
  ]
 },
 "q1": {
  "dur": 7.584,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "If X and Y are uncorrelated, each with variance two, what is Var of X plus Y?"
   ]
  ]
 },
 "ex127": {
  "dur": 21.792,
  "marks": {
   "table": 0.102,
   "means": 6.445,
   "cov": 12.487
  },
  "cues": [
   [
    0.102,
    "Now use the discrete joint function c times two x plus y, with c equals one over forty-two."
   ],
   [
    6.445,
    "Summing gives E of X equals twenty-nine over twenty-one and E of Y equals thirteen over seven."
   ],
   [
    12.487,
    "With E of X Y equals seventeen over seven, the covariance is E of X Y minus the product of the means, which is minus twenty over one hundred forty-seven."
   ]
  ]
 },
 "mgf": {
  "dur": 20.304,
  "marks": {
   "def": 0.102,
   "moments": 6.797,
   "sums": 12.773
  },
  "cues": [
   [
    0.102,
    "A moment generating function, or M G F, is M sub X of t equals E of e to the t X."
   ],
   [
    6.797,
    "Differentiating k times and setting t to zero gives the k-th moment E of X to the k."
   ],
   [
    12.773,
    "For independent variables, the M G F of X plus Y is the product M sub X of t times M sub Y of t."
   ]
  ]
 },
 "mgf_exp": {
  "dur": 16.752,
  "marks": {
   "exp": 0.102,
   "moments": 6.497
  },
  "cues": [
   [
    0.102,
    "For an exponential variable with rate lambda, the M G F is lambda over lambda minus t."
   ],
   [
    6.497,
    "Differentiating at zero gives the mean one over lambda, the second moment two over lambda squared, and in general E of X to the n equals n factorial over lambda to the n."
   ]
  ]
 },
 "q2": {
  "dur": 9.024,
  "marks": {},
  "cues": [
   [
    0.102,
    "Second quick check."
   ],
   [
    2.292,
    "An exponential variable has M G F two over two minus t."
   ],
   [
    7.031,
    "What is its mean?"
   ]
  ]
 },
 "practice": {
  "dur": 17.736,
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
    "Two independent variables have Var of X equals three and Var of Y equals five."
   ],
   [
    7.461,
    "What is Var of two X minus Y?"
   ],
   [
    10.417,
    "And if the M G F of J is point six e to the minus two t plus point four e to the minus t, what is E of J?"
   ]
  ]
 },
 "finish": {
  "dur": 9.12,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "You can now compute joint expectations, covariance and correlation, and read moments from a moment generating function."
   ]
  ]
 }
};
