/* ------------------------------------------------------------------
   FIGURES: every number that changes from year to year lives here.
   Update this one file each fall and the whole site follows.
   When to check:
     Nov   College Board prices, IRS tax figures for the next year
     Feb   Pell Grant maximum
     Jun   Federal loan rates (new rates start July 1)
     Dec   State minimum wages, FAFSA dates
   ------------------------------------------------------------------ */
window.FIGURES = {
  checked: "December 21, 2026",
  priceYear: "2026–27",

  /* College Board, Trends in College Pricing and Student Aid 2026.
     living = housing + food. */
  prices: {
    uniIn:   {tuition:12290, living:14430, books:1370, transport:1430, personal:2510},
    uniOut:  {tuition:32730, living:14430, books:1370, transport:1430, personal:2510},
    private: {tuition:46350, living:16570, books:1380, transport:1230, personal:2080},
    cc:      {tuition:4210,  living:11260, books:1620, transport:2150, personal:2760}
  },
  /* Planning estimates, not published averages. */
  foodAtHome: 3000,
  trade: {months:9, tuition:12000, living:0, books:2000, transport:1500, personal:1000},
  exampleSalary: 45000,

  /* Federal aid, 2026–27 award year. fsapartners.ed.gov (GEN-26-01, GENERAL-26-33) */
  pellMax: 7395, pellMin: 740, pellYear: "2026–27",
  studentRate: 6.52, plusRate: 9.07, rateYear: "2026–27", studentFee: 1.057,
  limits: {
    dependent:   {annual:[5500,6500,7500], total:31000},
    independent: {annual:[9500,10500,12500], total:57500},
    subsidized:  {annual:[3500,4500,5500], total:23000},
    plus:        {annual:20000, total:65000}
  },
  /* Tiered Standard plan, loans made on or after July 1, 2026: [balance under, years] */
  tiers: [[25000,10],[50000,15],[100000,20],[Infinity,25]],

  /* FAFSA cycle now open. Dates are YYYY-MM-DD. */
  fafsa: {form:"2027–28", texasPriority:"2027-01-15", federalDeadline:"2028-06-30"},

  /* IRS single filer: brackets are [taxable income up to, rate]. */
  tax: {
    2026: {deduction:16100, brackets:[[12400,.10],[50400,.12],[105700,.22],[Infinity,.24]]},
    2027: {deduction:16600, brackets:[[12800,.10],[52025,.12],[109125,.22],[Infinity,.24]]}
  },
  fica: .0765,

  /* Minimum wage: [today, next rate, date it starts]. The site switches on that date by itself.
     tax = rough flat state income tax estimate; people can edit it. */
  states: {
    AL:{n:"Alabama",w:[7.25],tax:4}, AK:{n:"Alaska",w:[14,15,"2027-07-01"],tax:0},
    AZ:{n:"Arizona",w:[15.15,15.65,"2027-01-01"],tax:2.5}, AR:{n:"Arkansas",w:[11],tax:3},
    CA:{n:"California",w:[16.90,17.40,"2027-01-01"],tax:1}, CO:{n:"Colorado",w:[15.16,15.71,"2027-01-01"],tax:4.4},
    CT:{n:"Connecticut",w:[16.94,17.48,"2027-01-01"],tax:3}, DE:{n:"Delaware",w:[15],tax:3.5},
    DC:{n:"Washington, D.C.",w:[18.40],tax:4.5}, FL:{n:"Florida",w:[15],tax:0},
    GA:{n:"Georgia",w:[7.25],tax:5.2}, HI:{n:"Hawaii",w:[16],tax:4}, ID:{n:"Idaho",w:[7.25],tax:5.3},
    IL:{n:"Illinois",w:[15],tax:4.95}, IN:{n:"Indiana",w:[7.25],tax:3}, IA:{n:"Iowa",w:[7.25],tax:3.8},
    KS:{n:"Kansas",w:[7.25],tax:3.5}, KY:{n:"Kentucky",w:[7.25],tax:3.5}, LA:{n:"Louisiana",w:[7.25],tax:3},
    ME:{n:"Maine",w:[15.10,15.70,"2027-01-01"],tax:4}, MD:{n:"Maryland",w:[15],tax:4.5},
    MA:{n:"Massachusetts",w:[15],tax:5}, MI:{n:"Michigan",w:[13.73,15,"2027-01-01"],tax:4.25},
    MN:{n:"Minnesota",w:[11.41,11.87,"2027-01-01"],tax:3}, MS:{n:"Mississippi",w:[7.25],tax:4},
    MO:{n:"Missouri",w:[15],tax:2.5}, MT:{n:"Montana",w:[10.85,11.20,"2027-01-01"],tax:4},
    NE:{n:"Nebraska",w:[15,15.26,"2027-01-01"],tax:3}, NV:{n:"Nevada",w:[12],tax:0},
    NH:{n:"New Hampshire",w:[7.25],tax:0}, NJ:{n:"New Jersey",w:[15.92,16.48,"2027-01-01"],tax:1.5},
    NM:{n:"New Mexico",w:[12],tax:2}, NY:{n:"New York",w:[16],tax:4}, NC:{n:"North Carolina",w:[7.25],tax:4},
    ND:{n:"North Dakota",w:[7.25],tax:.5}, OH:{n:"Ohio",w:[11,11.40,"2027-01-01"],tax:1},
    OK:{n:"Oklahoma",w:[7.25],tax:3}, OR:{n:"Oregon",w:[15.55],tax:6}, PA:{n:"Pennsylvania",w:[7.25],tax:3.07},
    RI:{n:"Rhode Island",w:[16,17,"2027-01-01"],tax:3}, SC:{n:"South Carolina",w:[7.25],tax:3},
    SD:{n:"South Dakota",w:[11.85,12.30,"2027-01-01"],tax:0}, TN:{n:"Tennessee",w:[7.25],tax:0},
    TX:{n:"Texas",w:[7.25],tax:0}, UT:{n:"Utah",w:[7.25],tax:4.5},
    VT:{n:"Vermont",w:[14.42,14.91,"2027-01-01"],tax:2.5}, VA:{n:"Virginia",w:[12.77,13.75,"2027-01-01"],tax:4},
    WA:{n:"Washington",w:[17.13,17.73,"2027-01-01"],tax:0}, WV:{n:"West Virginia",w:[8.75],tax:3},
    WI:{n:"Wisconsin",w:[7.25],tax:3.5}, WY:{n:"Wyoming",w:[7.25],tax:0}
  }
};
