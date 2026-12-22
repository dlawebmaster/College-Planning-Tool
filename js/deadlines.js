/* DEADLINES for first-year students starting fall 2027. Typed in by hand from each school's own site.
   Every August: open each `src`, update the dates and the test and fee notes, then change `checked`.
   id is the federal school number (UNITID). fee: a number, 0 for free, or null when not confirmed.
   test: "optional", "required", or "maybe".
   rolling: shown when there is no deadline, or none is posted.
   texan: a tuition discount Texas students can get at a school in another state. */
window.DEADLINES = {
  entry:"fall 2027", checked:"December 22, 2026",
  regions:["Dallas–Fort Worth","Houston area","San Antonio","Austin area","Panhandle and South Plains","El Paso","East Texas","College Station","Oklahoma","Louisiana","New Mexico","Arkansas","Georgia","Alabama","Tennessee","Washington, D.C.","North Carolina","Virginia","Florida","Mississippi","South Carolina","Maryland","Pennsylvania","Ohio","Kentucky","Missouri","Delaware","West Virginia","Alaska","Arizona","California","Colorado","Connecticut","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Maine","Massachusetts","Michigan","Minnesota","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New York","North Dakota","Oregon","Rhode Island","South Dakota","Utah","Vermont","Washington","Wisconsin","Wyoming"],
  /* State financial aid (FAFSA) dates for 2027–28, as listed by StudentAid.gov. Update each fall. */
  aidYear:"2027–28",
  aid:{
    AK:"Alaska Education Grant: file as soon as you can, while funds last. Alaska Performance Scholarship: June 30, 2027.",
    AL:"No statewide date. Each college sets its own, so ask the aid office.",
    AR:"Governor’s Distinguished Scholars: March 1, 2027. Academic Challenge and Arkansas Future Grant (fall): July 1, 2027.",
    AZ:"Arizona Promise: April 1, 2027.",
    CA:"March 2, 2027 for Cal Grants and most state aid.",
    CO:"No statewide date. Each college sets its own, so ask the aid office.",
    CT:"Priority date: February 15, 2027.",
    DC:"Priority date: June 25, 2027. DC Tuition Assistance Grant papers are due July 1, 2027.",
    DE:"May 15, 2027.",
    FL:"May 15, 2027.",
    GA:"File as soon as you can. Money goes first come, first served.",
    HI:"No statewide date. Each college sets its own, so ask the aid office.",
    IA:"July 1, 2027. Some programs have earlier dates.",
    ID:"Opportunity Scholarship: March 1, 2027.",
    IL:"Monetary Award Program: file as soon as you can, while funds last.",
    IN:"April 15, 2027.",
    KS:"Priority date: April 1, 2027.",
    KY:"File as soon as you can. Money goes first come, first served.",
    LA:"File by February 1, 2027. The state recommends it.",
    MA:"Priority date: May 1, 2027.",
    MD:"Educational Excellence Awards: March 1, 2027.",
    ME:"May 1, 2027.",
    MI:"Priority date: July 1, 2027.",
    MN:"State Grant: within 30 days of the start of your term. Ask about an earlier date for North Star Promise.",
    MO:"Priority date: February 1, 2027. Accepted through April 1, 2027.",
    MS:"HELP Grant: April 30, 2027. MTAG and MESG: October 15, 2027.",
    MT:"File as soon as you can. Money goes first come, first served.",
    NC:"Public universities and community colleges: June 1, 2027. Private colleges: as soon as you can.",
    ND:"File as soon as you can. Money goes first come, first served.",
    NE:"No statewide date. Each college sets its own, so ask the aid office.",
    NH:"No statewide date. Each college sets its own, so ask the aid office.",
    NJ:"New applicants: September 15, 2027. Students renewing a Tuition Aid Grant: April 15, 2027.",
    NM:"No statewide date. Each college sets its own, so ask the aid office.",
    NV:"Nevada Promise: April 1, 2027. Silver State Opportunity Grant: file as soon as you can.",
    NY:"June 30, 2028.",
    OH:"October 1, 2027.",
    OK:"No statewide date. Each college sets its own, so ask the aid office.",
    OR:"Oregon Opportunity Grant: file as soon as you can. State-run private scholarships: March 1, 2027.",
    PA:"May 1, 2027 for most students. August 1, 2027 for first-time students at community and trade schools.",
    RI:"No statewide date. Each college sets its own, so ask the aid office.",
    SC:"Need-based grants: file as soon as you can. Tuition Grants at private colleges: August 1, 2027.",
    SD:"No statewide date. Each college sets its own, so ask the aid office.",
    TN:"Tennessee Promise: April 1, 2027. State grant: file as soon as you can.",
    TX:"Priority date: January 15, 2027. Private and two-year colleges may set other dates.",
    UT:"No statewide date. Each college sets its own, so ask the aid office.",
    VA:"File as soon as you can. Dates vary by college.",
    VT:"File as soon as you can. Money goes first come, first served.",
    WA:"File as soon as you can. Money goes first come, first served.",
    WI:"No statewide date. Each college sets its own, so ask the aid office.",
    WV:"PROMISE Scholarship: March 1, 2027. Higher Education Grant: April 15, 2027.",
    WY:"No statewide date. Each college sets its own, so ask the aid office."
  },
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
  {id:228723,region:7,fee:75,test:"optional",dates:[["2026-12-01","Application deadline"],["2026-12-15","Documents due"]],src:"https://www.tamu.edu/admissions/how-to-apply/apply-as-freshman.html"},

  /* Oklahoma */
  {id:207500,region:8,fee:50,test:"optional",dates:[["2026-11-01","Early Action"],["2026-12-15","Final scholarship deadline"],["2027-02-01","Final deadline"]],src:"https://ou.edu/admissions/apply/freshman"},
  {id:207388,region:8,fee:null,test:"optional",testNote:"Most scholarships need a score",dates:[["2026-11-01","Early scholarship deadline"],["2027-02-01","Priority scholarship deadline"]],rolling:"No application deadline",
   texan:"The Out-of-State Achievement Scholarship is only for students from other states. It takes a 3.0 GPA and an ACT or SAT score.",src:"https://go.okstate.edu/admissions/freshman/dates-deadlines"},
  {id:207209,region:8,fee:null,test:"maybe",testNote:"Asks for ACT or similar scores",dates:[],rolling:"We found no fall 2027 deadline on its site. Call the admission office",src:"https://langston.edu/popups/first-time-entering-freshmen/"},
  /* Louisiana */
  {id:159391,region:9,fee:50,test:"optional",dates:[["2026-12-06","Priority deadline for scholarships"],["2027-02-01","Regular deadline"]],src:"https://www.lsu.edu/admissions/apply/freshman.php"},
  {id:160755,region:9,fee:null,test:"optional",dates:[["2026-11-01","Early Decision I"],["2026-11-10","Early Action"],["2027-01-15","Regular Decision and Early Decision II"]],src:"https://admission.tulane.edu/apply/instructions"},
  {id:160904,region:9,fee:0,test:"optional",testNote:"Write an essay if you apply without scores",dates:[["2026-12-01","Preferred scholarship deadline"],["2027-03-01","Preferred application deadline"]],src:"https://www.xula.edu/admissions/undergraduate-admission/firsttimefreshmen/index.html"},
  {id:160621,region:9,fee:20,test:"maybe",testNote:"Asks for ACT or SAT scores",dates:[["2027-02-01","Priority date for scholarships and the Honors College"],["2027-03-31","FAFSA priority date"]],rolling:"No fall deadline is posted for first-year students, so apply early",
   texan:"The Jaguar waiver drops the whole out-of-state fee, about $7,350 a year. It takes a 2.75 GPA, or a 24 ACT, or an 1160 SAT.",texanSrc:"https://www.subr.edu/page/1815",src:"https://www.subr.edu/page/apply"},
  {id:159009,region:9,fee:20,feeNote:"$20 application fee, and it cannot be waived",test:"required",testNote:"20 ACT or 1030 SAT, or a qualifying English or math score",dates:[],rolling:"No fall 2027 deadline is posted, so apply early",
   texan:"You can apply to have some or all of the out-of-state fee waived. It takes a 2.5 GPA, financial need, and a FAFSA.",texanSrc:"https://www.gram.edu/admissions/waivers/",src:"https://www.gram.edu/admissions/"},
  /* New Mexico */
  {id:187985,region:10,fee:25,test:"optional",dates:[["2027-02-01","Apply for out-of-state tuition scholarships"],["2027-06-01","Priority date for applications"]],
   texan:"LUE Plus lets you pay the New Mexico resident price, about $23,149 off each year. It takes a 3.0 GPA or a 20 ACT (1030 SAT). Awards are limited, so apply by February 1.",texanSrc:"https://scholarship.unm.edu/",src:"https://admissions.unm.edu/future-students/freshmen/"},
  {id:188030,region:10,fee:25,test:"optional",testNote:"Not listed as an admission requirement",dates:[["2026-12-01","Top scholarships"],["2027-03-01","FAFSA priority date"]],rolling:"No deadline is posted for U.S. students",
   texan:"If you live within 135 miles of the campus, such as in El Paso, tuition drops from $26,963 to about $9,310 a year.",texanSrc:"https://admissions.nmsu.edu/cost-and-aid/cost-of-attendance.html",src:"https://admissions.nmsu.edu/start/index.html"},
  /* Arkansas */
  {id:106397,region:11,fee:60,feeNote:"$60 application fee for out-of-state students, $40 for Arkansas residents",test:"optional",testNote:"Optional with a 3.2 GPA or higher, but scholarships need a score",dates:[["2026-11-01","Early admission"],["2027-01-15","Apply by now to be considered for scholarships"],["2027-02-01","Final scholarship deadline"],["2027-08-01","Final deadline"]],
   texan:"The New Arkansan award covers 70% to 90% of the out-of-state difference, about $14,700 to $18,900 a year. It starts at a 3.2 GPA. Send ACT or SAT scores by February 1.",texanSrc:"https://scholarships.uark.edu/nrta/",src:"https://admissions.uark.edu/apply/new-freshman.php"},
  {id:106412,region:11,fee:40,test:"required",testNote:"Send scores before you enroll",dates:[],rolling:"No fall 2027 deadline is posted yet. Fall 2026 applications closed August 25",src:"https://uapb.edu/admissions/undergraduate-admissions/admissions-requirements/"},

  /* Georgia */
  {id:140553,region:12,fee:50,test:"optional",testNote:"Some scholarships need a score",dates:[["2026-11-01","Early Decision"],["2026-12-15","Early Action"],["2027-02-01","Regular Decision"]],src:"https://morehouse.edu/admissions/requirements-and-deadlines"},
  {id:141060,region:12,fee:50,test:"optional",dates:[["2026-11-01","Early Decision and Early Action"],["2027-02-01","Regular Decision"]],src:"https://www.spelman.edu/admissions/applying-to-spelman/first-time-student-applicant.html"},
  {id:138947,region:12,fee:35,test:"optional",dates:[["2026-11-01","Early Action"],["2027-04-15","Regular Decision"]],src:"https://www.cau.edu/admissions/apply-cau"},
  {id:139959,region:12,fee:70,test:"required",dates:[["2026-10-15","Early Action"],["2027-01-01","Regular Decision"],["2027-01-15","Transcripts and scores due"]],src:"https://admissions.uga.edu/apply/deadlines/"},
  {id:139755,region:12,fee:null,test:"required",dates:[["2026-11-02","Early Action for students outside Georgia"],["2027-01-06","Regular Decision"],["2027-01-22","Transcripts and scores due"],["2027-01-31","Financial aid papers due"]],src:"https://admission.gatech.edu/first-year/deadlines"},
  {id:139940,region:12,fee:null,test:"required",testNote:"Required for the Atlanta campus",dates:[["2026-11-15","Early Action, honors, and scholarships"],["2027-05-01","Final deadline"]],src:"https://admissions.gsu.edu/bachelors-degree/apply/"},
  /* Alabama */
  {id:100654,region:13,fee:30,test:"maybe",testNote:"Asks for scores and combines them with your GPA. You need at least a 2.25",dates:[["2027-06-15","Final deadline"]],
   texan:"The Normalite Scholarship for out-of-state freshmen was $4,395 a semester last year. It took a 2.25 GPA with an 18 ACT, or a 3.0 with a 17. Ask if it is offered for fall 2027.",texanSrc:"https://www.aamu.edu/admissions-aid/undergraduate-admissions/incoming-students-message-board.html",src:"https://www.aamu.edu/admissions-aid/undergraduate-admissions/incoming-freshman-students.html"},
  {id:100724,region:13,fee:30,test:"maybe",testNote:"Asks for scores. The score you need depends on your GPA",dates:[["2027-07-30","Application, transcript, and scores due"]],
   texan:"The Promise Scholarship is worth $8,328, about the whole out-of-state difference. You can be considered with a 2.75 GPA.",texanSrc:"https://www.alasu.edu/financial-aid/types-of-aid/index.php",src:"https://www.alasu.edu/admissions/index.php"},
  {id:102377,region:13,fee:25,test:"optional",testNote:"Without scores you need a 3.0 GPA and an essay",dates:[["2027-01-01","Priority scholarship application closes"]],rolling:"No fall deadline is posted for first-year students, so apply early",src:"https://www.tuskegee.edu/admissions/Criteria-for-Freshmen.html"},
  {id:100751,region:13,fee:50,feeNote:"$50 application fee for out-of-state students, free for Alabama residents",test:"optional",testNote:"Required if your GPA is below 3.0. Automatic scholarships need a score",dates:[["2026-12-04","Priority and scholarship deadline"]],rolling:"Applications are taken on a rolling basis after that",
   texan:"Automatic out-of-state scholarships run from $6,000 to $28,000 a year with a 3.5 GPA and a 25 ACT (1200 SAT) or higher. The December 4 deadline has passed, but late applicants may be considered if money is left.",texanSrc:"https://scholarships.ua.edu/freshman/out-of-state/",src:"https://admissions.ua.edu/freshman/"},
  {id:100858,region:13,fee:50,test:"required",dates:[["2026-12-01","Last Early Action round, needed for scholarships"],["2027-02-01","Regular Decision"]],src:"https://auburn.edu/admissions/prospective-students/freshmen/index.php"},
  /* Tennessee */
  {id:220181,region:14,fee:null,test:"optional",testNote:"Top scholarships need a score",dates:[["2026-11-01","Early Action I"],["2027-02-01","Early Action II, the last round for priority scholarships"],["2027-07-15","Regular Decision, if space is left"]],src:"https://www.fisk.edu/admissions/apply/"},
  {id:221838,region:14,fee:25,feeNote:"$25 application fee, and it cannot be waived",test:"maybe",testNote:"Asks for ACT or SAT scores",dates:[["2027-07-15","Financial aid priority date"]],rolling:"No fall deadline is posted. The catalog asks for everything at least 45 days before the semester",src:"https://www.tnstate.edu/apply/"},
  {id:221999,region:14,fee:50,test:"optional",dates:[["2026-11-01","Early Decision I"],["2027-01-01","Regular Decision and Early Decision II"]],src:"https://admissions.vanderbilt.edu/apply/"},
  {id:221759,region:14,fee:75,test:"required",testNote:"Only tests taken through December 2026 count",dates:[["2026-11-01","Early Action"],["2027-01-05","Regular Decision"],["2027-01-20","Transcripts and scores due"]],src:"https://admissions.utk.edu/important-dates-and-deadlines/"},
  /* Washington, D.C. */
  {id:131520,region:15,fee:45,feeNote:"$45 application fee, and it cannot be waived",test:"optional",dates:[["2026-11-01","Early Decision and Early Action"],["2027-02-01","Regular Decision"]],src:"https://admission.howard.edu/undergraduate/first-year"},
  {id:131469,region:15,fee:80,test:"optional",dates:[["2026-11-01","Early Decision I"],["2027-01-05","Regular Decision and Early Decision II"]],src:"https://undergraduate.admissions.gwu.edu/apply/first-year-applicants"},
  {id:131399,region:15,fee:null,feeNote:"Its site says the application fee is waived for now",test:"maybe",testNote:"Its pages disagree. A 2.5 GPA may be enough without scores, so ask",dates:[["2027-05-15","Priority deadline"],["2027-08-01","Final deadline"]],src:"https://www.udc.edu/apply/"},

  /* North Carolina */
  {id:199102,region:16,fee:60,test:"optional",testNote:"Required if your weighted GPA is below 2.8",dates:[["2026-11-01","Early Action"],["2027-02-01","Regular Decision"],["2027-02-15","Transcripts and other papers due"]],rolling:"After February 1, applications are taken on a rolling basis",src:"https://www.ncat.edu/admissions/undergraduate/dates-and-deadlines.php"},
  {id:199157,region:16,fee:50,test:"optional",testNote:"Required if your weighted GPA is below 2.8. You need at least a 2.5",dates:[["2026-10-15","First priority deadline"],["2026-11-15","Second priority deadline"],["2027-01-15","Third priority deadline"]],rolling:"You can still apply after January 15, until the class is full",src:"https://www.nccu.edu/admissions/first-year-students"},
  {id:199120,region:16,fee:85,test:"optional",testNote:"Required if your weighted GPA is below 2.8",dates:[["2026-10-15","Early Action"],["2027-01-15","Regular Decision"],["2027-02-21","Transcripts and scores due"]],src:"https://admissions.unc.edu/apply/types-of-applications/first-year/"},
  {id:199193,region:16,fee:85,test:"optional",dates:[["2026-11-01","Early Action"],["2027-01-15","Regular Decision"],["2027-02-01","Transcripts and other papers due"]],src:"https://admissions.ncsu.edu/apply/deadlines/"},
  {id:198419,region:16,fee:null,test:"optional",dates:[["2026-11-02","Early Decision"],["2027-01-04","Regular Decision"]],src:"https://admissions.duke.edu/apply/"},
  /* Virginia */
  {id:232265,region:17,fee:60,test:"maybe",testNote:"Optional with a high GPA. Its pages say 3.3 or 3.6, so ask. Merit scholarships need a score",dates:[["2026-11-15","Early Action, needed for merit scholarships"],["2027-03-01","Regular Decision"]],src:"https://home.hamptonu.edu/admissions/freshmen/"},
  {id:232937,region:17,fee:25,test:"optional",dates:[["2027-02-01","Honors College priority deadline"],["2027-05-01","Priority deadline"]],src:"https://www.nsu.edu/About/Administrative-Offices-Services/Admissions/First-Year-Students"},
  {id:234155,region:17,fee:0,test:"optional",dates:[["2027-03-01","Apply by now to be reviewed before the financial aid date"],["2027-03-31","Financial aid priority date"],["2027-05-01","Final deadline"]],src:"https://www.vsu.edu/admissions/apply/freshman-apply/"},
  {id:234076,region:17,fee:null,test:"maybe",testNote:"Its site says optional, but we could not confirm that for fall 2027",dates:[["2026-11-01","Early Decision and Early Action"],["2027-01-05","Regular Decision"]],src:"https://admission.virginia.edu/apply"},
  {id:233921,region:17,fee:60,test:"optional",dates:[["2026-11-15","Early Action"],["2027-01-15","Regular Decision"],["2027-01-22","Scholarship application and FAFSA due"],["2027-01-24","Self-reported grades due"]],src:"https://www.vt.edu/admissions/undergraduate/apply/dates-and-deadlines.html"},
  /* Florida */
  {id:133650,region:18,fee:30,test:"required",dates:[["2026-11-01","Early Action"],["2027-02-01","Regular Decision"],["2027-02-14","Transcripts and scores due"],["2027-05-01","Last date, if space is left"]],src:"https://admissions.famu.edu/student-types/freshman.php"},
  {id:132602,region:18,fee:0,test:"optional",testNote:"You need at least a 2.8 GPA for regular admission",dates:[["2027-05-01","Priority deadline"],["2027-08-01","Final deadline"]],src:"https://www.cookman.edu/admissionsaid/admissions/deadlines/admissions-dates-and-deadlines.html"},
  {id:134130,region:18,fee:30,test:"required",dates:[["2026-10-15","Early Decision"],["2026-11-01","Early Action"],["2027-01-15","Regular Decision"],["2027-01-22","Grades and scores due"]],src:"https://admissions.ufl.edu/apply/freshman/deadlines"},
  {id:134097,region:18,fee:30,test:"required",dates:[["2026-10-15","Early Decision"],["2026-12-01","Regular Decision"],["2027-03-01","Rolling round, the last chance to apply"],["2027-03-08","Grades and scores due"]],src:"https://admissions.fsu.edu/deadlines"},
  /* Mississippi */
  {id:175856,region:19,fee:25,test:"maybe",testNote:"Its policy says optional, but its freshman page asks for scores. Send them if you have them",dates:[],rolling:"No fall deadline is posted. The application portal shows the dates, so start early",src:"https://www.jsums.edu/admissions/freshman/"},
  {id:175342,region:19,fee:null,test:"maybe",testNote:"Asks for scores. The score you need depends on your GPA",dates:[],rolling:"Applications are accepted all year. Apply early for aid and housing",
   texan:"Alcorn State dropped its out-of-state tuition, so you pay the same tuition as Mississippi students.",texanSrc:"https://www.alcorn.edu/wp-content/uploads/2023/08/2023-2024_ASU_Undergraduate_Catalog.2.pdf",src:"https://www.alcorn.edu/admissions/admissions-requirements/"},
  {id:176080,region:19,fee:50,test:"maybe",testNote:"Not needed for the automatic out-of-state scholarship. Ask if you need one to get in",dates:[["2026-12-01","Priority date for competitive scholarships"],["2027-08-01","Final deadline"]],
   texan:"An automatic out-of-state scholarship pays $12,000 a year with a 3.3 GPA, $16,000 with a 3.6, or $19,000 with a 4.1. It uses your 9th to 11th grade GPA, and no test score is needed.",texanSrc:"https://sfa.msstate.edu/scholarships/out-state-freshman-scholarships",src:"https://catalog.msstate.edu/undergraduate/admissionsinformation/applications/"},
  {id:176017,region:19,fee:null,test:"optional",testNote:"Send a score if your unweighted GPA is below 3.2",dates:[["2027-01-10","Scholarship and honors applications due. Get admitted first"]],rolling:"We did not find a final application deadline. Reviews can take 3 to 4 weeks",src:"https://olemiss.edu/admissions/undergraduate-admissions/application-process/"},

  /* South Carolina */
  {id:218733,region:20,fee:25,test:"maybe",testNote:"Asks for scores",dates:[["2027-05-31","Application, transcript, and scores due"]],src:"https://scsu.edu/admissions/admissions_policies.php"},
  {id:217873,region:20,fee:0,test:"maybe",testNote:"Its freshman page asks for scores, but some pages say optional, so ask. It looks for a 2.8 GPA",dates:[["2026-11-01","Priority date"]],rolling:"After that, applications are taken on a rolling basis while there is space",src:"https://www.claflin.edu/admissions-aid/how-to-apply/freshman"},
  {id:217882,region:20,fee:70,test:"optional",testNote:"Check that this still holds for fall 2027",dates:[["2026-10-15","Early Action"],["2027-01-01","Regular Decision"],["2027-01-10","Grades and other papers due"],["2027-05-01","Last date to apply, if space is left"]],src:"https://www.clemson.edu/admissions/undergraduate-admissions/apply/first-year.html"},
  {id:218663,region:20,fee:70,test:"optional",dates:[["2026-10-15","Early Action"],["2026-12-01","Regular Decision"],["2027-01-15","Papers due if you applied by December 1"]],src:"https://sc.edu/admissions-at-sc/undergraduate-admissions/"},
  /* Maryland */
  {id:163453,region:21,fee:35,test:"optional",dates:[["2026-12-01","Priority deadline"],["2027-01-31","Honors College application closes"],["2027-04-01","Final deadline"],["2027-04-30","Transcripts and other papers due"]],src:"https://www.morgan.edu/office-of-undergraduate-admission-and-recruitment/how-to-apply/application-deadlines"},
  {id:162007,region:21,fee:null,feeNote:"Its catalog says there is no application fee, but check before you apply",test:"optional",testNote:"The honors program needs a score",dates:[["2027-01-01","Priority deadline"],["2027-02-15","Apply by now to be considered for scholarships"]],rolling:"Applications are reviewed on a rolling basis",src:"https://bowiestate.edu/admissions-and-aid/undergraduate-admissions/freshman-admissions.php"},
  {id:163338,region:21,fee:null,test:"optional",dates:[["2026-11-15","Priority deadline"],["2027-02-15","Fall deadline"]],rolling:"If you miss February 15, ask. Some pages call it a priority date",src:"https://www.umes.edu/admissions/freshman/"},
  {id:163286,region:21,fee:null,test:"optional",dates:[["2026-11-01","Early Action, best for scholarships"],["2027-01-20","Regular deadline"],["2027-03-01","FAFSA priority date"]],src:"https://admissions.umd.edu/apply/freshman-applicants"},
  {id:162928,region:21,fee:null,test:"required",dates:[["2026-11-01","Early Decision I"],["2027-01-02","Regular Decision and Early Decision II"],["2027-01-15","Financial aid papers due"]],src:"https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/"},
  /* Pennsylvania */
  {id:213598,region:22,fee:0,feeNote:"No fee if you use Lincoln’s own application",test:"optional",testNote:"You need at least a 2.4 GPA",dates:[["2027-02-01","Priority deadline"],["2027-04-01","FAFSA priority date"],["2027-05-01","Final deadline"]],src:"https://www.lincoln.edu/admissions/undergraduate/apply/first-year-student.html"},
  {id:211608,region:22,fee:35,test:"optional",testNote:"You need at least a 2.5 GPA",dates:[],rolling:"We did not find a posted fall deadline, so apply early and ask",src:"https://cheyney.edu/admissions/"},
  {id:214777,region:22,fee:null,test:"optional",dates:[["2026-11-01","Early Action"],["2026-12-01","Recommended date for everyone else"]],rolling:"Applications are still reviewed as they come in, but the main campus gets harder to get into",src:"https://www.psu.edu/resources/first-year-students/deadlines"},
  {id:215293,region:22,fee:55,test:"optional",testNote:"Without scores you need a personal statement",dates:[["2026-12-01","Automatic scholarship review"]],rolling:"There is no set deadline. Applications are reviewed as they come in, so apply early",src:"https://admissions.pitt.edu/first-year-student/"},
  {id:216339,region:22,fee:55,test:"optional",dates:[["2026-11-01","Early Action"],["2027-02-01","Regular Decision and FAFSA priority date"]],src:"https://admissions.temple.edu/apply/first-year-students"},
  {id:215062,region:22,fee:75,test:"required",dates:[["2026-11-01","Early Decision"],["2027-01-05","Regular Decision"]],src:"https://admissions.upenn.edu/how-to-apply/first-year-applicants"},
  /* Ohio */
  {id:201690,region:23,fee:null,test:"optional",testNote:"You need at least a 2.2 GPA",dates:[["2027-08-01","Transcripts due, the last date for fall"]],rolling:"The school says the best time to apply is October to April",src:"https://www.centralstate.edu/firstyear-undergraduate-admissions"},
  {id:206491,region:23,fee:null,test:"optional",testNote:"Merit scholarships need a score",dates:[],rolling:"We did not find a posted fall deadline, so apply early and ask",src:"https://wilberforce.edu/admissions/"},
  {id:204796,region:23,fee:60,test:"required",testNote:"Required for the Columbus campus",dates:[["2026-11-01","Early Action"],["2027-01-15","Regular Decision"],["2027-02-01","FAFSA priority date"]],src:"https://undergrad.osu.edu/welcome/freshmen"},
  {id:201885,region:23,fee:50,test:"optional",dates:[["2026-11-01","Early Action, needed for scholarships and honors"],["2027-03-01","Final deadline"]],src:"https://www.admissions.uc.edu/apply/deadlines.html"},

  /* Kentucky */
  {id:157058,region:24,fee:null,test:"maybe",testNote:"Its freshman page asks for an 18 ACT or 960 SAT and a 2.5 GPA. Other pages differ, so ask if you are below that",dates:[],rolling:"We did not find a posted fall deadline, so apply early and ask",src:"https://www.kysu.edu/student-success-and-retention/admissions/first-time-freshmen.php"},
  {id:461759,region:24,fee:0,test:"maybe",testNote:"Ask if you need a score. Its honors college does",dates:[],rolling:"We did not find a posted fall deadline, so apply early and ask",src:"https://simmonscollegeky.edu/admissions/"},
  {id:157085,region:24,fee:50,test:"optional",dates:[["2026-12-01","Early Action, needed for scholarships and honors"],["2027-02-15","Regular Decision"],["2027-03-01","FAFSA priority date"]],src:"https://admission.uky.edu/apply"},
  {id:157289,region:24,fee:30,feeNote:"$30 application fee, waived if you get free or reduced lunch",test:"optional",dates:[["2026-12-06","Competitive scholarships"],["2027-02-15","Priority deadline"],["2027-04-01","Be admitted by now for automatic out-of-state scholarships"]],src:"https://louisville.edu/admissions/apply/first-time-freshman-applicants"},
  /* Missouri */
  {id:177940,region:25,fee:null,test:"optional",testNote:"Students from outside Missouri need at least a 2.0 GPA",dates:[["2027-06-15","Priority deadline"],["2027-07-15","Final deadline"]],rolling:"Freshmen with a 2.5 GPA or higher get an automatic scholarship",src:"https://www.lincolnu.edu/events/2027/07/fall-2027-undergraduate-application-deadline.html"},
  {id:177551,region:25,fee:null,test:"maybe",testNote:"Asks for scores",dates:[["2027-02-01","FAFSA priority date"],["2027-03-01","Freshman scholarship priority date"],["2027-05-01","Priority deadline"],["2027-08-01","Final deadline"]],rolling:"These follow last year’s calendar. The school had not posted fall 2027 dates when we checked, so confirm them",src:"https://futurehornet.hssu.edu/"},
  {id:178396,region:25,fee:55,test:"optional",dates:[["2026-12-01","Scholarship deadline"],["2027-02-01","FAFSA priority date"]],rolling:"Applications are still reviewed as they come in",src:"https://admissions.missouri.edu/apply/dates-deadlines/"},
  {id:179867,region:25,fee:75,test:"optional",dates:[["2026-11-02","Early Action and Early Decision I"],["2027-01-04","Regular Decision and Early Decision II"],["2027-02-01","Financial aid papers due for Regular Decision"]],src:"https://admissions.washu.edu/how-to-apply/application-dates-deadlines/"},
  {id:179159,region:25,fee:0,test:"optional",dates:[["2026-12-01","Early Action"],["2027-01-04","Honors program application"],["2027-01-19","Early Decision II"],["2027-04-01","Regular Decision, preferred date"]],rolling:"After April 1 it takes applications while there is space",src:"https://www.slu.edu/admission/freshman/deadlines.php"},
  /* Delaware */
  {id:130934,region:26,fee:35,test:"optional",dates:[["2026-11-02","Early Action"],["2027-04-15","Regular Decision"],["2027-08-01","Last date, rolling admission"]],src:"https://www.desu.edu/admissions/undergraduate-students"},
  {id:130943,region:26,fee:75,test:"optional",dates:[["2026-11-01","Early Action and Honors College"],["2026-12-01","Nursing"],["2027-01-15","Regular Decision"]],src:"https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/freshman-admissions/"},
  /* West Virginia */
  {id:237899,region:27,fee:20,test:"required",testNote:"Asks for an 18 ACT or 870 SAT and a 2.0 GPA",dates:[],rolling:"No fall date is posted. Papers are due at least 30 days before classes start, and the school suggests applying six months early",src:"https://wvstateu.edu/students/future-students/applying-to-wvsu/"},
  {id:237215,region:27,fee:null,test:"required",testNote:"With a 3.0 GPA any score counts. With a 2.0 you need an 18 ACT or 970 SAT",dates:[],rolling:"No fall date is posted. Finish your file by February for scholarships. Nursing and imaging programs have January dates, so ask now",src:"https://bluefieldstate.edu/admissions/getting-started/first-time-freshmen"},
  {id:238032,region:27,fee:65,feeNote:"$65 application fee for out-of-state students, $20 for West Virginia residents",test:"optional",dates:[["2027-03-01","FAFSA priority date"],["2027-08-01","Final deadline. Be admitted by now for automatic scholarships"]],src:"https://admissions.wvu.edu/how-to-apply/first-time-freshmen"},

  /* More HBCUs: Texas */
  {id:227429,region:0,fee:0,test:"optional",testNote:"It looks for a 3.0 weighted GPA",dates:[],rolling:"No fall deadline is posted. It offers earlier decisions and scholarship review, so apply early",src:"https://paulquinn.edu/prospective-students/"},
  {id:225575,region:3,fee:25,test:"optional",testNote:"You need at least a 2.3 GPA. Texans send TSI, ACT, or SAT scores after they get in",dates:[["2027-02-01","Priority deadline"],["2027-05-01","Regular deadline"]],rolling:"The freshman page does not list dates. These come from its transfer page and an older bulletin, so confirm them",src:"https://htu.edu/enrollment-management/first-year-students/"},
  {id:229887,region:6,fee:25,test:"maybe",testNote:"Scores are used only to place you in classes. You need a 2.0 GPA",dates:[["2027-06-30","Priority deadline"],["2027-07-01","Housing application due"]],src:"https://www.wileyc.edu/admissions-resources1"},
  {id:225885,region:6,fee:50,test:"maybe",testNote:"Asks for scores, but open to anyone who finished high school or a GED",dates:[["2027-08-01","Applications and payments due"]],rolling:"This date comes from an older catalog, so confirm it",src:"https://catalog.jarvis.edu/content.php?catoid=4&navoid=213"},
  {id:228884,region:6,fee:20,test:"maybe",testNote:"Open admission. It expects a 2.0 GPA, but you can still be considered below that",dates:[],rolling:"No fall deadline is posted, so apply early and ask",src:"https://texascollege.edu/enrollment-management-br-student-success-institutional-strategy/admission-requirements/first-time-freshman/"},
  /* More HBCUs: other states */
  {id:158802,region:9,fee:40,test:"optional",testNote:"Without scores you need a 3.0 GPA",dates:[["2027-06-01","Priority deadline"]],rolling:"Applications are taken on a rolling basis. We could not open its freshman page, so confirm this date",src:"https://apply.dillard.edu/"},
  {id:176406,region:19,fee:25,test:"required",testNote:"Its pages ask for a 2.0 or a 2.5 GPA, so aim for 2.5",dates:[["2027-07-01","Enrollment confirmation and medical forms due"]],rolling:"No application deadline is posted, so apply well before July 1",src:"https://www.tougaloo.edu/admissions/admission-requirements"},
  {id:234164,region:17,fee:null,test:"maybe",testNote:"You need a 2.0 GPA. Ask if you need a score",dates:[],rolling:"No fall deadline is posted, so apply early and ask",src:"https://www.vuu.edu/admissions-at-union/apply-online"},
  {id:199999,region:16,fee:50,test:"optional",testNote:"Required if your weighted GPA is below 2.8. You need at least a 2.5",dates:[["2027-06-30","Final deadline"]],src:"https://www.wssu.edu/admissions/apply/application-deadlines.html"},

  /* Alaska */
  {id:102553,region:28,fee:0,feeNote:"Free to apply. Late applications cost $25",test:"maybe",testNote:"Ask if you need a score. You need about a 2.5 GPA for a bachelor’s degree",dates:[["2027-07-15","Application deadline"],["2027-08-15","Late deadline"]],src:"https://www.uaa.alaska.edu/admissions/deadlines.cshtml"},
  {id:102614,region:28,fee:null,test:"optional",testNote:"Scores are not used, even for scholarships",dates:[["2027-01-01","Suggested date to apply"]],rolling:"You can still apply after January 1. Check its site for the final deadline",src:"https://www.uaf.edu/admissions/apply/ug.php"},
  /* Arizona */
  {id:104151,region:29,fee:85,feeNote:"$85 application fee for out-of-state students",test:"maybe",testNote:"A score is one of several ways to qualify. A 3.0 GPA or top 25% of your class also works",dates:[["2026-11-01","Priority date"],["2027-01-15","Regular date and FAFSA priority date"]],rolling:"Applications may still be accepted after January 15",src:"https://admission.asu.edu/apply/first-year"},
  /* California */
  {id:110635,region:30,fee:null,feeNote:"You pay a separate fee for each UC campus",test:"optional",testNote:"UC does not look at scores for admission",dates:[["2026-11-30","University of California deadline"]],src:"https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/dates-and-deadlines.html"},
  {id:110662,region:30,fee:null,feeNote:"You pay a separate fee for each UC campus",test:"optional",testNote:"UC does not look at scores for admission",dates:[["2026-11-30","University of California deadline"]],src:"https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/dates-and-deadlines.html"},
  {id:110680,region:30,fee:null,feeNote:"You pay a separate fee for each UC campus",test:"optional",testNote:"UC does not look at scores for admission",dates:[["2026-11-30","University of California deadline"]],src:"https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/dates-and-deadlines.html"},
  {id:123961,region:30,fee:null,test:"optional",dates:[["2026-11-01","Early Decision and Early Action"],["2026-12-01","Scholarships and performing arts majors"],["2027-01-10","Regular Decision for most majors"]],src:"https://admission.usc.edu/prospective-students/how-to-apply/first-year-students/"},
  /* Colorado */
  {id:126614,region:31,fee:65,test:"optional",dates:[["2026-11-15","Early Action"],["2027-01-15","Regular Decision"]],src:"https://www.colorado.edu/admissions/process/first-year/apply"},
  {id:126818,region:31,fee:65,test:"maybe",testNote:"Ask if you need a score",dates:[["2026-11-15","Early Action"],["2027-01-15","Regular Decision, with scholarship review"],["2027-07-15","Last day to apply"]],src:"https://admissions.colostate.edu/apply/freshmen/"},
  /* Connecticut */
  {id:129020,region:32,fee:80,test:"maybe",testNote:"Ask if you need a score",dates:[["2026-11-01","Early Decision"],["2026-12-01","Priority date for merit scholarships and honors"],["2027-01-15","Regular Decision"]],src:"https://admissions.uconn.edu/apply/first-year/deadlines/"},
  {id:130794,region:32,fee:null,test:"required",dates:[["2026-11-01","Early Action"],["2027-01-02","Regular Decision"]],src:"https://admissions.yale.edu/timelines"},
  /* Hawaii */
  {id:141574,region:33,fee:70,test:"maybe",testNote:"Ask if you need a score",dates:[],rolling:"We could not confirm the fall deadline, so check its site now",src:"https://manoa.hawaii.edu/admissions/freshman/"},
  /* Idaho */
  {id:142115,region:34,fee:null,test:"maybe",testNote:"Ask if you need a score",dates:[["2026-12-15","Out-of-state scholarship priority date"],["2027-05-01","Standard deadline"]],src:"https://www.boisestate.edu/admissions/apply/nonresident/"},
  {id:142285,region:34,fee:50,test:"optional",testNote:"With a 3.0 unweighted GPA no score is needed",dates:[],rolling:"We did not find the fall deadline, so apply early and ask",src:"https://www.uidaho.edu/admissions-apply/first-year-students"},
  /* Illinois */
  {id:145637,region:35,fee:75,test:"optional",dates:[["2026-11-01","Early Action"],["2027-01-05","Regular Decision"],["2027-01-11","Transcripts and other papers due"]],src:"https://www.admissions.illinois.edu/first-year/"},
  {id:147767,region:35,fee:75,test:"optional",dates:[["2026-11-01","Early Decision"],["2027-01-04","Regular Decision"]],src:"https://admissions.northwestern.edu/apply/application-deadlines.html"},
  /* Indiana */
  {id:151351,region:36,fee:65,test:"optional",dates:[["2026-11-01","Early Action, best for scholarships"],["2027-02-01","Regular Decision"]],src:"https://admissions.indiana.edu/apply/deadlines.html"},
  {id:243780,region:36,fee:null,test:"required",dates:[["2026-11-01","Early Action"]],rolling:"Early Action has passed. We could not confirm the regular deadline, so check its site now",src:"https://admissions.purdue.edu/become-student/guide/"},
  {id:152080,region:36,fee:null,test:"optional",dates:[["2026-11-01","Early Action"],["2027-01-04","Regular Decision"],["2027-01-15","Financial aid and other papers due"]],src:"https://admissions.nd.edu/apply/how-to-apply/"},
  /* Iowa */
  {id:153658,region:37,fee:55,test:"optional",testNote:"Some majors may need one",dates:[["2027-02-01","Scholarship deadline"]],rolling:"Applications are reviewed as they come in",
   texan:"The National Scholars Award for out-of-state freshmen pays $2,000 to $15,000 a year. Apply by February 1 and you are considered automatically.",texanSrc:"https://admissions.uiowa.edu/cost-aid/first-year-non-resident-scholarships",src:"https://admissions.uiowa.edu/apply/how-apply/first-year-admissions"},
  /* Kansas */
  {id:156125,region:38,fee:40,test:"optional",dates:[["2026-12-01","Scholarship priority date"],["2027-03-01","Last date to be admitted for merit scholarships, while money lasts"]],rolling:"Applications are reviewed all year",
   texan:"You pay in-state tuition if you live in the Dallas–Fort Worth, Houston, San Antonio, Austin, or Waco area. Other Texans get 33% off out-of-state tuition. It is automatic once you are admitted.",texanSrc:"https://www.wichita.edu/admissions/undergraduate/OOS_set/tx-shockers.php",src:"https://www.wichita.edu/admissions/undergraduate/tuition_programs/index.php"},
  {id:155317,region:38,fee:null,test:"optional",dates:[["2026-12-01","Freshman scholarship deadline"]],rolling:"Applications are reviewed as they come in",src:"https://admissions.ku.edu/apply"},
  {id:155399,region:38,fee:40,test:"optional",testNote:"Some scholarships need a score",dates:[["2026-12-01","Priority date"],["2027-02-01","Scholarship network application"]],rolling:"You can still apply after the priority date",src:"https://www.k-state.edu/admissions/undergrad/manhattan/apply/incoming-freshmen/guide.html"},
  /* Maine */
  {id:161253,region:39,fee:0,test:"optional",dates:[["2026-12-01","Early Action"],["2027-03-01","Regular deadline"]],rolling:"After March 1, applications are taken on a rolling basis",src:"https://umaine.edu/admissions/apply/"},
  /* Massachusetts */
  {id:166629,region:40,fee:null,test:"optional",dates:[["2026-11-05","Early Action"],["2027-01-15","Regular Decision"],["2027-03-01","FAFSA priority date"]],src:"https://www.umass.edu/admissions/important-dates-deadlines"},
  {id:166027,region:40,fee:95,test:"required",dates:[["2026-11-01","Early Action"],["2027-01-01","Regular Decision"]],src:"https://college.harvard.edu/admissions/apply/first-year-applicants"},
  {id:166683,region:40,fee:75,test:"required",testNote:"Take the test before December 31",dates:[["2026-11-01","Early Action"],["2027-01-04","Regular Decision"]],src:"https://mitadmissions.org/apply/firstyear/deadlines-requirements/"},
  /* Michigan */
  {id:170976,region:41,fee:null,test:"optional",dates:[["2026-11-01","Early Decision and Early Action"],["2027-02-01","Regular Decision"],["2027-03-01","Final FAFSA and CSS Profile date"]],src:"https://admissions.umich.edu/apply/first-year-applicants/first-year-application-plans"},
  {id:171100,region:41,fee:75,test:"optional",dates:[["2026-11-01","Early Action, best for scholarships"],["2027-02-01","Priority deadline"],["2027-04-01","Final deadline"]],src:"https://admissions.msu.edu/apply/first-year/dates-and-deadlines"},
  /* Minnesota */
  {id:174066,region:42,fee:55,test:"optional",dates:[["2026-11-01","Early Action I"],["2026-12-01","Early Action II"],["2027-01-01","Regular deadline"]],src:"https://admissions.tc.umn.edu/admissions/freshman-admission-university-minnesota-twin-cities"},
  /* Montana */
  {id:180489,region:43,fee:null,test:"optional",dates:[["2027-01-15","Early Action"],["2027-03-01","Priority date"]],rolling:"After that, applications are taken while there is space",src:"https://www.umt.edu/admissions/dates-and-deadlines.php"},
  /* Nebraska */
  {id:181464,region:44,fee:45,test:"optional",testNote:"Send one if you have it for the best scholarships",dates:[["2026-11-01","Priority date"],["2027-02-01","Scholarship deadline"],["2027-05-01","Final deadline"]],src:"https://admissions.unl.edu/apply/first-year-dates-deadlines/"},
  /* Nevada */
  {id:182281,region:45,fee:60,test:"optional",dates:[["2026-11-15","Scholarship and financial aid priority date"],["2027-06-01","Final deadline"]],src:"https://www.unlv.edu/admissions/undergraduate/first-year"},
  {id:182290,region:45,fee:0,test:"maybe",testNote:"Ask if you need a score",dates:[["2027-02-15","Scholarship, financial aid, and housing priority date"]],rolling:"You can apply after this. Check its site for the final deadline",src:"https://www.unr.edu/admissions/freshman"},
  /* New Hampshire */
  {id:183044,region:46,fee:null,test:"optional",dates:[["2026-11-15","Early Action"],["2027-02-01","Regular Decision"]],src:"https://catalog.unh.edu/undergraduate/general-information/admission/"},
  {id:182670,region:46,fee:null,test:"required",dates:[["2026-11-01","Early Decision"],["2027-01-01","Regular Decision"]],src:"https://admissions.dartmouth.edu/apply-dartmouth"},
  /* New Jersey */
  {id:186380,region:47,fee:null,test:"optional",dates:[["2026-11-01","Early Action"],["2026-12-01","Regular Decision"]],rolling:"After that, applications are taken while there is space",src:"https://admissions.rutgers.edu/apply/dates-deadlines/new-brunswick"},
  {id:186399,region:47,fee:null,test:"optional",dates:[["2026-11-01","Early Action"],["2027-01-15","Regular Decision, extended"]],src:"https://admissions.rutgers.edu/apply/dates-deadlines/newark"},
  /* New York */
  {id:190150,region:48,fee:85,test:"optional",dates:[["2027-01-01","Regular Decision"]],src:"https://undergrad.admissions.columbia.edu/apply/firstyear"},
  /* North Dakota */
  {id:200280,region:49,fee:35,feeNote:"$35 application fee, and it cannot be waived",test:"optional",dates:[["2027-02-01","Priority date for automatic scholarships"],["2027-08-15","Final deadline"]],src:"https://und.edu/admissions/freshmen/apply.html"},
  {id:200332,region:49,fee:null,test:"optional",dates:[["2026-12-01","First scholarship round"],["2027-02-01","Second scholarship round"],["2027-08-01","Final deadline"]],src:"https://www.ndsu.edu/admission/first-year"},
  /* Oregon */
  {id:209551,region:50,fee:null,test:"maybe",testNote:"Ask if you need a score",dates:[["2026-11-01","Early Action"],["2027-01-15","Regular Decision"],["2027-02-15","Transcripts and other papers due"]],
   texan:"The Oregon Distinction Scholarship pays out-of-state freshmen up to $20,000. Apply by January 15 and you are considered automatically.",texanSrc:"https://admissions.uoregon.edu/mid-year-deadlines-admission",src:"https://admissions.uoregon.edu/freshmen/deadlines"},
  {id:209542,region:50,fee:65,test:"optional",dates:[["2026-11-02","Early Action"],["2027-02-01","Priority deadline, best for scholarships"]],src:"https://admissions.oregonstate.edu/undergraduate-admission-deadlines"},
  /* Rhode Island */
  {id:217484,region:51,fee:null,test:"maybe",testNote:"Ask if you need a score",dates:[["2026-11-01","Early Decision"],["2026-12-01","Early Action"],["2027-01-04","Talent Development program, extended"],["2027-02-01","Regular Decision and scholarship priority date"]],src:"https://web.uri.edu/admission/first-year/"},
  /* South Dakota */
  {id:219356,region:52,fee:null,test:"maybe",testNote:"Your GPA alone can earn the automatic scholarship",dates:[],rolling:"We did not find the fall deadline, so apply early and ask",src:"https://sdstate.edu/admissions/first-time-freshmen-scholarships"},
  /* Utah */
  {id:230764,region:53,fee:55,test:"optional",testNote:"Homeschool students may need one",dates:[["2026-12-01","Early Action and merit scholarships"],["2027-02-01","Financial aid priority date"]],rolling:"You can still apply after December 1. Check its site for the final deadline",src:"https://admissions.utah.edu/apply/freshman-students/"},
  /* Vermont */
  {id:231174,region:54,fee:0,test:"optional",dates:[["2026-11-01","Early Action and Early Decision I"],["2027-01-15","Regular Decision and Early Decision II"],["2027-02-01","FAFSA due"]],src:"https://www.uvm.edu/admissions/undergraduate/how-apply-first-years"},
  /* Washington */
  {id:236948,region:55,fee:85,test:"optional",dates:[["2026-12-01","First-year deadline, extended this year"]],src:"https://admit.washington.edu/apply/first-year/how-to-apply/"},
  {id:236939,region:55,fee:70,test:"optional",testNote:"Scores are not used for admission",dates:[["2027-01-31","Scholarship application and FAFSA"],["2027-03-31","First-year deadline"]],src:"https://admission.wsu.edu/apply/first-year-students/"},
  /* Wisconsin */
  {id:240444,region:56,fee:80,test:"optional",dates:[["2027-01-15","Regular Decision"],["2027-01-22","Transcripts and other papers due"]],src:"https://admissions.wisc.edu/apply-as-a-freshman/"},
  /* Wyoming */
  {id:240727,region:57,fee:40,test:"optional",testNote:"A good score can raise your scholarship",dates:[],rolling:"There is no fixed deadline. Apply early in senior year for the most scholarship money",
   texan:"The Brown and Gold Commitment pays new out-of-state students $3,000, $5,000, $8,000, or $12,000 a year, based on your GPA. A test score can raise it.",texanSrc:"https://www.uwyo.edu/sfa/scholarships/non-residents/brown-and-gold-commitment.html",src:"https://www.uwyo.edu/admissions/freshman/index.html"}
  ]
};
