const tools = [
  // Writing
  {name:"ChatGPT",category:"Writing",link:"https://chat.openai.com"},
  {name:"Jasper AI",category:"Writing",link:"https://www.jasper.ai"},
  {name:"Writesonic",category:"Writing",link:"https://writesonic.com"},
  {name:"Copy.ai",category:"Writing",link:"https://www.copy.ai"},
  {name:"Rytr",category:"Writing",link:"https://rytr.me"},

  // Coding
  {name:"GitHub Copilot",category:"Coding",link:"https://github.com/features/copilot"},
  {name:"Codeium",category:"Coding",link:"https://codeium.com"},
  {name:"Tabnine",category:"Coding",link:"https://www.tabnine.com"},
  {name:"Replit Ghostwriter",category:"Coding",link:"https://replit.com"},
  {name:"Amazon CodeWhisperer",category:"Coding",link:"https://aws.amazon.com/codewhisperer"},

  // Image
  {name:"Midjourney",category:"Image",link:"https://www.midjourney.com"},
  {name:"DALL-E",category:"Image",link:"https://openai.com/dall-e"},
  {name:"Stable Diffusion",category:"Image",link:"https://stability.ai"},
  {name:"Leonardo AI",category:"Image",link:"https://leonardo.ai"},
  {name:"Adobe Firefly",category:"Image",link:"https://firefly.adobe.com"},

  // Video
  {name:"Runway",category:"Video",link:"https://runwayml.com"},
  {name:"Pika Labs",category:"Video",link:"https://pika.art"},
  {name:"Synthesia",category:"Video",link:"https://www.synthesia.io"},
  {name:"Descript",category:"Video",link:"https://www.descript.com"},
  {name:"InVideo AI",category:"Video",link:"https://invideo.io"},

  // Audio
  {name:"ElevenLabs",category:"Audio",link:"https://elevenlabs.io"},
  {name:"Murf AI",category:"Audio",link:"https://murf.ai"},
  {name:"Play.ht",category:"Audio",link:"https://play.ht"},
  {name:"Speechify",category:"Audio",link:"https://speechify.com"},
  {name:"Lovo AI",category:"Audio",link:"https://lovo.ai"},

  // Data
  {name:"Power BI",category:"Data",link:"https://powerbi.microsoft.com"},
  {name:"Tableau",category:"Data",link:"https://www.tableau.com"},
  {name:"DataRobot",category:"Data",link:"https://www.datarobot.com"},
  {name:"H2O.ai",category:"Data",link:"https://h2o.ai"},
  {name:"RapidMiner",category:"Data",link:"https://rapidminer.com"},

  // Automation
  {name:"Zapier",category:"Automation",link:"https://zapier.com"},
  {name:"Make",category:"Automation",link:"https://make.com"},
  {name:"Notion AI",category:"Automation",link:"https://notion.so"},
  {name:"Coda AI",category:"Automation",link:"https://coda.io"},
  {name:"Power Automate",category:"Automation",link:"https://powerautomate.microsoft.com"},

  // Cybersecurity
  {name:"Darktrace",category:"Cybersecurity",link:"https://darktrace.com"},
  {name:"CrowdStrike",category:"Cybersecurity",link:"https://crowdstrike.com"},
  {name:"SentinelOne",category:"Cybersecurity",link:"https://sentinelone.com"},
  {name:"Vectra AI",category:"Cybersecurity",link:"https://vectra.ai"},
  {name:"Splunk",category:"Cybersecurity",link:"https://splunk.com"},

  // Marketing
  {name:"HubSpot AI",category:"Marketing",link:"https://hubspot.com"},
  {name:"Mailchimp AI",category:"Marketing",link:"https://mailchimp.com"},
  {name:"AdCreative.ai",category:"Marketing",link:"https://adcreative.ai"},
  {name:"Shopify Magic",category:"Marketing",link:"https://shopify.com"},
  {name:"Klaviyo AI",category:"Marketing",link:"https://klaviyo.com"},

  // Education
  {name:"Khanmigo",category:"Education",link:"https://khanacademy.org"},
  {name:"Duolingo AI",category:"Education",link:"https://duolingo.com"},
  {name:"Quizlet AI",category:"Education",link:"https://quizlet.com"},
  {name:"Photomath",category:"Education",link:"https://photomath.com"},
  {name:"Socratic",category:"Education",link:"https://socratic.org"}
];

const container = document.getElementById("toolsContainer");
const filterButtons = document.getElementById("filterButtons");
const searchInput = document.getElementById("searchInput");

const categories = ["All", ...new Set(tools.map(t => t.category))];

categories.forEach(cat => {
  const btn = document.createElement("button");
  btn.textContent = cat;
  btn.onclick = () => filterTools(cat);
  filterButtons.appendChild(btn);
});

function displayTools(filtered) {
  container.innerHTML = "";
  filtered.forEach(tool => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${tool.name}</h3>
      <p>${tool.category}</p>
      <button onclick="window.open('${tool.link}','_blank')">
        Visit Website
      </button>
    `;
    container.appendChild(card);
  });
}

function filterTools(category) {
  if (category === "All") {
    displayTools(tools);
  } else {
    displayTools(tools.filter(t => t.category === category));
  }
}

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  displayTools(
    tools.filter(t => t.name.toLowerCase().includes(value))
  );
});

displayTools(tools);
