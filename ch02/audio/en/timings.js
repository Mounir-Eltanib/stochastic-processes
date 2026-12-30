window.TIMINGS = {
 "intro": {
  "dur": 14.712,
  "marks": {
   "title": 0.102
  },
  "cues": [
   [
    0.102,
    "Chapter two: joint distributions, marginals, independence and conditioning."
   ],
   [
    5.547,
    "When two random variables are observed together, a table or a surface gives the probability of each pair, and the margins recover each variable alone."
   ]
  ]
 },
 "joint_table": {
  "dur": 17.376,
  "marks": {
   "table": 0.102,
   "entries": 8.047
  },
  "cues": [
   [
    0.102,
    "For discrete X and Y, the joint probability function is f of x comma y equals P of X equals x and Y equals y."
   ],
   [
    8.047,
    "Every entry is non-negative and all entries sum to one."
   ],
   [
    11.992,
    "In this table, P of X equals two and Y equals one is zero point one five."
   ]
  ]
 },
 "marginal": {
  "dur": 21.96,
  "marks": {
   "row": 0.102,
   "col": 6.562,
   "sums": 11.302
  },
  "cues": [
   [
    0.102,
    "The marginal probability of X equals x is the row total: add f of x comma y over all y."
   ],
   [
    6.562,
    "The marginal of Y equals y is the column total: add over all x."
   ],
   [
    11.302,
    "For this table the X marginals are point two zero, point five zero and point three zero; the Y marginals are point one zero, point three zero, point four five and point one five."
   ]
  ]
 },
 "joint_cdf": {
  "dur": 15.432,
  "marks": {
   "def": 0.102,
   "block": 6.302
  },
  "cues": [
   [
    0.102,
    "The joint C D F is F of x comma y equals P of X is at most x and Y is at most y."
   ],
   [
    6.302,
    "Sum the entries inside the lower-left block."
   ],
   [
    9.714,
    "For x equals one and y equals two, adding the six entries gives zero point six."
   ]
  ]
 },
 "q1": {
  "dur": 7.32,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Using the same table, what is the marginal probability P of Y equals two?"
   ]
  ]
 },
 "dependence": {
  "dur": 15.144,
  "marks": {
   "ind": 0.102,
   "factor": 6.38
  },
  "cues": [
   [
    0.102,
    "X and Y are independent when f of x comma y equals f of x times f of y for every pair."
   ],
   [
    6.38,
    "The joint function c times two x plus y cannot be split into a function of x alone times a function of y alone, so these variables are dependent."
   ]
  ]
 },
 "minmax": {
  "dur": 21.576,
  "marks": {
   "z": 0.102,
   "w": 11.641
  },
  "cues": [
   [
    0.102,
    "Independence also simplifies derived variables."
   ],
   [
    4.089,
    "For Z the maximum of X and Y, the C D F is F sub Z of z equals F sub X of z times F sub Y of z."
   ],
   [
    11.641,
    "For W the minimum, use the complement: F sub W of w equals one minus one minus F sub X of w times one minus F sub Y of w."
   ]
  ]
 },
 "continuous_joint": {
  "dur": 16.248,
  "marks": {
   "surface": 0.102,
   "volume": 5.781,
   "region": 9.466
  },
  "cues": [
   [
    0.102,
    "For continuous variables, the joint density is a surface over the x y plane."
   ],
   [
    5.781,
    "It is non-negative and its total volume is one."
   ],
   [
    9.466,
    "The probability of a rectangle is the volume above that rectangle: a double integral of f of x comma y."
   ]
  ]
 },
 "marginal_cont": {
  "dur": 16.608,
  "marks": {
   "strip": 0.102,
   "marg": 6.172,
   "cdf": 9.779
  },
  "cues": [
   [
    0.102,
    "To get the marginal density of X, fix x and integrate the joint density over all y."
   ],
   [
    6.172,
    "Likewise f of y integrates over all x."
   ],
   [
    9.779,
    "Differentiating the joint C D F twice, first with respect to x and y, recovers the joint density."
   ]
  ]
 },
 "ex118": {
  "dur": 20.424,
  "marks": {
   "density": 0.102,
   "norm": 6.953,
   "factor": 13.919
  },
  "cues": [
   [
    0.102,
    "Take f of x comma y equals c x y on zero less than x less than four and one less than y less than five."
   ],
   [
    6.953,
    "Its integral is c times eight times twelve, equal to ninety-six c, so c equals one over ninety-six."
   ],
   [
    13.919,
    "This density factors into a function of x times a function of y, so X and Y are independent."
   ]
  ]
 },
 "q2": {
  "dur": 8.856,
  "marks": {},
  "cues": [
   [
    0.102,
    "Second quick check."
   ],
   [
    2.292,
    "For that density, what is the marginal C D F F sub X of x on the interval from zero to four?"
   ]
  ]
 },
 "conditional": {
  "dur": 21.456,
  "marks": {
   "def": 0.102,
   "disc": 4.414,
   "eg": 13.333
  },
  "cues": [
   [
    0.102,
    "Conditioning restricts the sample space to one observed value."
   ],
   [
    4.414,
    "In the discrete case, the conditional probability of Y equals y given X equals x is f of x comma y divided by the marginal f of x."
   ],
   [
    13.333,
    "With the earlier function c times two x plus y, setting x equals two gives f of y given two equals four plus y over twenty-two."
   ]
  ]
 },
 "cond_cont": {
  "dur": 25.296,
  "marks": {
   "triangle": 0.102,
   "mx": 8.307,
   "my": 13.242,
   "cy": 19.375
  },
  "cues": [
   [
    0.102,
    "Now take f of x comma y equals eight x y on the triangle where y lies between zero and x, and x lies between zero and one."
   ],
   [
    8.307,
    "Integrating over y gives the marginal f of x equals four x cubed."
   ],
   [
    13.242,
    "Integrating over x from y to one gives f of y equals four y times one minus y squared."
   ],
   [
    19.375,
    "Dividing, the conditional density of Y given X equals x is two y over x squared."
   ]
  ]
 },
 "final1": {
  "dur": 11.016,
  "marks": {},
  "cues": [
   [
    0.102,
    "Full practice."
   ],
   [
    2.07,
    "For that triangular density eight x y, what is the marginal density f of x, and what is P of Y greater than one half given X equals one?"
   ]
  ]
 },
 "finish": {
  "dur": 9.456,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "You can now read a joint distribution, extract marginals, test independence, and condition one variable on another."
   ]
  ]
 }
};
