/* DEADLINES for first-year students starting fall 2027. Typed in by hand from each school's own site.
   Every August: open each `src`, update the dates and the test and fee notes, then change `checked`.
   id is the federal school number (UNITID). fee: a number, 0 for free, or null when not confirmed.
   test: "optional", "required", or "maybe". */
window.DEADLINES = {
  entry:"fall 2027", checked:"December 21, 2026",
  regions:["Dallas–Fort Worth","Houston area","San Antonio","Austin area","Panhandle and South Plains","El Paso","East Texas","College Station"],
  schools:[
  {id:227216,region:0,fee:75,test:"optional",dates:[["2027-01-15","Be admitted and finish the FAFSA for North Texas Promise"],["2027-03-01","Be admitted for the UNT Excellence Scholarship"],["2027-07-31","Final deadline"]],src:"https://www.unt.edu/admissions/freshman/deadlines-fees.html"},
  {id:228787,region:0,fee:75,test:"optional",dates:[["2026-12-01","Priority deadline"],["2027-05-01","Regular deadline"]],src:"https://enroll.utdallas.edu/freshman/deadlines-and-fees/"},
  {id:228246,region:0,fee:0,feeNote:"Fee waived for all first-year students",test:"optional",dates:[["2026-11-01","Early Action and Early Decision I"],["2027-01-15","Regular Decision and Early Decision II"]],src:"https://www.smu.edu/admission/apply/undergraduate-admission/process"},
  {id:225511,region:1,fee:75,test:"optional",dates:[["2026-11-02","Scholarship priority date"],["2027-05-31","Final deadline"]],src:"https://www.uh.edu/undergraduate-admissions/apply/incoming-freshman/"},
  {id:227757,region:1,fee:75,test:"optional",testNote:"Not required, but Rice recommends sending scores",dates:[["2026-11-01","Early Decision I"],["2027-01-04","Regular Decision and Early Decision II"]],src:"https://admission.rice.edu/apply/first-year-domestic-applicants"},
  {id:229063,region:1,fee:42,test:"maybe",testNote:"Asks for scores. A 2.5 GPA or top 25% rank can also qualify you",dates:[["2027-07-15","Final deadline"]],src:"https://tsu.edu/admissions/freshman.php"},
  {id:227526,region:1,fee:40,test:"optional",dates:[["2026-12-01","Scholarship priority date"],["2027-05-17","Final deadline"]],src:"https://www.pvamu.edu/admissions/application-deadlines/"},
  {id:229027,region:2,fee:75,test:"optional",dates:[["2027-01-15","Priority and Distinguished Presidential Scholarship"],["2027-06-01","Final deadline"]],src:"https://future.utsa.edu/freshman/admissions/"},
  {id:229267,region:2,fee:null,test:"optional",dates:[["2026-11-01","Early Action and Early Decision I"],["2027-02-01","Regular Decision and Early Decision II"]],src:"https://trinity.edu/admissions/apply"},
  {id:228778,region:3,fee:75,test:"required",dates:[["2026-10-15","Early Action"],["2026-12-07","Regular deadline (extended)"]],src:"https://admissions.utexas.edu/apply/freshman/"},
  {id:228459,region:3,fee:75,test:"optional",testNote:"Optional if you rank in the top 75% of your class",dates:[["2026-12-01","Priority date"],["2027-07-15","Final deadline"]],src:"https://www.admissions.txst.edu/future-students/priority-dates.html"},
  {id:229115,region:4,fee:null,test:"optional",dates:[["2026-12-01","Priority scholarship date"],["2027-04-01","Be admitted for guaranteed merit awards"],["2027-05-01","Priority date for applications"],["2027-08-01","Final deadline"]],src:"https://www.depts.ttu.edu/admissions/apply/ImportantDates/"},
  {id:229814,region:4,fee:0,feeNote:"Free on the WT application",test:"maybe",testNote:"Not needed if you have a 3.0 GPA or rank in the top 35%",dates:[["2026-12-01","Early scholarship date"],["2027-02-01","Scholarship priority date"],["2027-08-01","Final deadline"]],src:"https://www.wtamu.edu/admissions/apply/deadlines.html"},
  {id:228796,region:5,fee:0,test:"maybe",testNote:"Asks for SAT, ACT, or TSI scores",dates:[],rolling:"Applications are taken all year",src:"https://www.utep.edu/admissions/first-time-in-college/"},
  {id:228431,region:6,fee:50,test:"optional",dates:[["2027-02-01","Scholarship application closes"]],rolling:"No application deadline",src:"https://www.sfasu.edu/apply/first-year"},
  {id:228723,region:7,fee:75,test:"optional",dates:[["2026-12-01","Application deadline"],["2026-12-15","Documents due"]],src:"https://www.tamu.edu/admissions/how-to-apply/apply-as-freshman.html"}
  ]
};
