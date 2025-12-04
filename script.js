document.addEventListener('DOMContentLoaded', function(){

    const form = document.getElementById('careerForm');
    const roadmapOutput = document.getElementById('roadmapOutput');
    const degreeSelect = document.getElementById('degree');
    const languageSelector = document.getElementById('language');

    let currentLang = 'en';
    languageSelector.addEventListener('change', ()=>{ currentLang = languageSelector.value; });

    const translations = {
        en:{skills:"Skills & Learning", career:"Career Progression", community:"Professional Communities"},
        si:{skills:"කෞශල්‍ය සහ අධ්‍යාපනය", career:"වෘත්තීය ප්‍රගතිය", community:"වෘත්තීය සංගම්"},
        ta:{skills:"திறன்கள் மற்றும் கற்றல்", career:"வேலை வளர்ச்சி", community:"தொழில் சமூகங்கள்"}
    };

    const careerData = {};
// ------------------ Pre-filled Career Data ------------------
const prefill = {
    mechanical: {
        school: {
            student: {skill:["Basic Math","Workshop Safety"],career:["Apprentice"],community:[]},
            degrees: {
                "Diploma in Mechanical Engineering": {
                    student:{skill:["Basic CAD","Metal Work"],career:["Junior Technician"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    entry:{skill:["CAD","Material Science"],career:["Technician"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    manager:{skill:["Project Management"],career:["Team Lead"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    senior:{skill:["Advanced Design","Leadership"],career:["Senior Engineer"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    entrepreneur:{skill:["Business Planning","Manufacturing Startup"],career:["Founder"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]}
                },
                "BSc Mechanical Engineering": {
                    student:{skill:["CAD","Thermodynamics"],career:["Junior Engineer"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    entry:{skill:["FEA","Project Handling"],career:["Engineer"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    manager:{skill:["Team Management"],career:["Project Manager"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    senior:{skill:["System Design","Leadership"],career:["Senior Engineer"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]},
                    entrepreneur:{skill:["Startup Strategy","Innovation"],career:["Mechanical Entrepreneur"],community:[{name:"IMechE",link:"https://www.imeche.org/"}]}
                }
            }
        }
    },
    accounting: {
        school: {
            student:{skill:["Basic Math","Excel"],career:["Assistant"],community:[]},
            degrees: {
                "BSc Accounting": {
                    student:{skill:["Accounting Principles"],career:["Junior Accountant"],community:[{name:"ACCA",link:"https://www.accaglobal.com/"}]},
                    entry:{skill:["Financial Analysis"],career:["Accountant"],community:[{name:"ACCA",link:"https://www.accaglobal.com/"}]},
                    manager:{skill:["Team Leadership"],career:["Accounting Manager"],community:[{name:"ACCA",link:"https://www.accaglobal.com/"}]},
                    senior:{skill:["Audit & Compliance"],career:["Senior Accountant"],community:[{name:"ACCA",link:"https://www.accaglobal.com/"}]},
                    entrepreneur:{skill:["Accounting Consultancy"],career:["Accounting Entrepreneur"],community:[{name:"ACCA",link:"https://www.accaglobal.com/"}]}
                }
            }
        }
    },
    it: {
        school: {
            student:{skill:["Basic Coding","Typing"],career:["Intern"],community:[]},
            degrees: {
                "BSc Computer Science": {
                    student:{skill:["Python","HTML/CSS"],career:["Junior Developer"],community:[{name:"IEEE Computer Society",link:"https://www.computer.org/"}]},
                    entry:{skill:["JavaScript","Databases"],career:["Software Developer"],community:[{name:"IEEE Computer Society",link:"https://www.computer.org/"}]},
                    manager:{skill:["Project Management"],career:["Team Lead"],community:[{name:"IEEE Computer Society",link:"https://www.computer.org/"}]},
                    senior:{skill:["System Architecture"],career:["Senior Developer"],community:[{name:"IEEE Computer Society",link:"https://www.computer.org/"}]},
                    entrepreneur:{skill:["Startup Creation"],career:["Tech Entrepreneur"],community:[{name:"IEEE Computer Society",link:"https://www.computer.org/"}]}
                }
            }
        }
    },
    healthcare: {
        school: {
            student:{skill:["Basic First Aid"],career:["Assistant"],community:[]},
            degrees: {
                "Diploma Nursing": {
                    student:{skill:["Patient Care"],career:["Nursing Assistant"],community:[{name:"ICN",link:"https://www.icn.ch/"}]},
                    entry:{skill:["Clinical Skills"],career:["Registered Nurse"],community:[{name:"ICN",link:"https://www.icn.ch/"}]},
                    manager:{skill:["Team Supervision"],career:["Nurse Supervisor"],community:[{name:"ICN",link:"https://www.icn.ch/"}]},
                    senior:{skill:["Healthcare Management"],career:["Head Nurse"],community:[{name:"ICN",link:"https://www.icn.ch/"}]},
                    entrepreneur:{skill:["Health Services Management"],career:["Healthcare Entrepreneur"],community:[{name:"ICN",link:"https://www.icn.ch/"}]}
                }
            }
        }
    },
    business: {
        school: {
            student:{skill:["Basic Math","Communication"],career:["Assistant"],community:[]},
            degrees: {
                "BBA": {
                    student:{skill:["Business Basics"],career:["Junior Executive"],community:[{name:"AMA",link:"https://www.ama.org/"}]},
                    entry:{skill:["Management"],career:["Executive"],community:[{name:"AMA",link:"https://www.ama.org/"}]},
                    manager:{skill:["Leadership"],career:["Manager"],community:[{name:"AMA",link:"https://www.ama.org/"}]},
                    senior:{skill:["Strategy"],career:["Senior Manager"],community:[{name:"AMA",link:"https://www.ama.org/"}]},
                    entrepreneur:{skill:["Startup Planning"],career:["Business Owner"],community:[{name:"AMA",link:"https://www.ama.org/"}]}
                }
            }
        }
    },
    arts: {
        school: {
            student:{skill:["Drawing","Creativity"],career:["Assistant"],community:[]},
            degrees: {
                "BFA": {
                    student:{skill:["Sketching","Design Basics"],career:["Junior Designer"],community:[{name:"AIGA",link:"https://www.aiga.org/"}]},
                    entry:{skill:["Digital Design"],career:["Designer"],community:[{name:"AIGA",link:"https://www.aiga.org/"}]},
                    manager:{skill:["Team Management"],career:["Design Manager"],community:[{name:"AIGA",link:"https://www.aiga.org/"}]},
                    senior:{skill:["Creative Direction"],career:["Senior Designer"],community:[{name:"AIGA",link:"https://www.aiga.org/"}]},
                    entrepreneur:{skill:["Freelancing"],career:["Art Entrepreneur"],community:[{name:"AIGA",link:"https://www.aiga.org/"}]}
                }
            }
        }
    },
    entrepreneurship: {
        school: {
            student:{skill:["Idea Generation","Basic Finance"],career:["Starter"],community:[]},
            degrees: {
                "Entrepreneurship Program": {
                    student:{skill:["Business Idea","Planning"],career:["Junior Entrepreneur"],community:[{name:"Startup Grind",link:"https://www.startupgrind.com/"}]},
                    entry:{skill:["Funding","Networking"],career:["Entrepreneur"],community:[{name:"Startup Grind",link:"https://www.startupgrind.com/"}]},
                    manager:{skill:["Scaling Business"],career:["Founder"],community:[{name:"Startup Grind",link:"https://www.startupgrind.com/"}]},
                    senior:{skill:["Innovation"],career:["Serial Entrepreneur"],community:[{name:"Startup Grind",link:"https://www.startupgrind.com/"}]},
                    entrepreneur:{skill:["Global Strategy"],career:["Business Tycoon"],community:[{name:"Startup Grind",link:"https://www.startupgrind.com/"}]}
                }
            }
        }
    }
};

// Merge prefill into careerData & degreeOptions
for(const field in prefill){
    careerData[field] = prefill[field];
    degreeOptions[field] = {};
    for(const edu in prefill[field]){
        degreeOptions[field][edu] = [];
        if(prefill[field][edu].degrees){
            for(const deg in prefill[field][edu].degrees){
                degreeOptions[field][edu].push(deg);
            }
        }
    }
}

    const degreeOptions = {};

    function updateDegrees(){
        const field = document.getElementById('field').value;
        const education = document.getElementById('education').value;
        degreeSelect.innerHTML = '<option value="">Select Degree</option>';
        if(degreeOptions[field] && degreeOptions[field][education]){
            degreeOptions[field][education].forEach(d=>degreeSelect.appendChild(Object.assign(document.createElement('option'),{value:d,textContent:d})));
        }
    }

    document.getElementById('field').addEventListener('change',updateDegrees);
    document.getElementById('education').addEventListener('change',updateDegrees);

    form.addEventListener('submit',function(e){
        e.preventDefault();
        const field = document.getElementById('field').value;
        const education = document.getElementById('education').value;
        const degree = document.getElementById('degree').value;
        const experience = document.getElementById('experience').value;

        if(!field || !education || !experience){ alert("Please fill all fields"); return; }

        let data = careerData[field] && careerData[field][education];

        if(degree && data && data.degrees && data.degrees[degree]){
            data = data.degrees[degree][experience] || data.degrees[degree].student;
        } else if(data){
            data = data[experience] || data.student;
        }

        roadmapOutput.innerHTML = "";

        if(data){
            if(data.skill){ let card=`<div class="roadmap-card"><h3>${translations[currentLang].skills}</h3><ul>`; data.skill.forEach(i=>card+=`<li>${i}</li>`); card+="</ul></div>"; roadmapOutput.innerHTML+=card; }
            if(data.career){ let card=`<div class="roadmap-card"><h3>${translations[currentLang].career}</h3><ul>`; data.career.forEach(i=>card+=`<li>${i}</li>`); card+="</ul></div>"; roadmapOutput.innerHTML+=card; }
            if(data.community){ let card=`<div class="roadmap-card"><h3>${translations[currentLang].community}</h3><ul>`; data.community.forEach(i=>card+=`<li><a href="${i.link}" target="_blank">${i.name}</a></li>`); card+="</ul></div>"; roadmapOutput.innerHTML+=card; }
        } else { roadmapOutput.innerHTML=`<div class="roadmap-card"><p>No roadmap available for this selection yet.</p></div>`; }

        roadmapOutput.scrollIntoView({behavior:"smooth"});
    });

    // Admin panel
    document.getElementById('addDegreeBtn').addEventListener('click',function(e){
        e.preventDefault();
        const field = document.getElementById('adminField').value;
        const education = document.getElementById('adminEducation').value;
        const degreeName = document.getElementById('adminDegreeName').value.trim();
        const experience = document.getElementById('adminExperience').value;
        const skills = document.getElementById('adminSkills').value.split(',').map(s=>s.trim()).filter(s=>s);
        const career = document.getElementById('adminCareer').value.split(',').map(c=>c.trim()).filter(c=>c);
        const community = document.getElementById('adminCommunity').value.split(',').map(c=>{
            const parts = c.split('|');
            return {name:parts[0]?.trim(), link:parts[1]?.trim()};
        }).filter(c=>c.name && c.link);

        if(!field || !education || !degreeName || !experience){ alert("Please fill all admin fields"); return; }

        if(!careerData[field]) careerData[field]={};
        if(!careerData[field][education]) careerData[field][education]={student:{skill:[],career:[],community:[]},degrees:{}};
        if(!careerData[field][education].degrees[degreeName]) careerData[field][education].degrees[degreeName]={student:{skill:[],career:[],community:[]},entry:{skill:[],career:[],community:[]},manager:{skill:[],career:[],community:[]},senior:{skill:[],career:[],community:[]},entrepreneur:{skill:[],career:[],community:[]}};

        careerData[field][education].degrees[degreeName][experience] = {skill:skills, career:career, community:community};

        if(!degreeOptions[field]) degreeOptions[field]={};
        if(!degreeOptions[field][education]) degreeOptions[field][education]=[];
        if(!degreeOptions[field][education].includes(degreeName)) degreeOptions[field][education].push(degreeName);

        alert(`Degree ${degreeName} for ${experience} added/updated!`);
        updateDegrees();
    });

});
