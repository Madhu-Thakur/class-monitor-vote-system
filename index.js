 const API_URL = "https://crudcrud.com/api/7b49d34d271d4cb39704df6f6e07a25a/votes";  

let monitors = {
  Suresh: [],
  Deepank: [],
  Abhik: []
};

//  Load votes from API
async function loadVotes() {
  const response = await fetch(API_URL);
  const data = await response.json();

  // Reset monitors
  monitors = { Suresh: [], Deepank: [], Abhik: [] };

  // Fill data
  data.forEach(vote => {
    monitors[vote.monitor].push({ name: vote.name, id: vote._id });
  });

  updateDisplay();
}

// Add a vote (CREATE)
async function vote() {
  const name = document.getElementById("studentName").value.trim();
  const selectedMonitor = document.getElementById("monitorSelect").value;

  if (name === "") {
    alert("Please enter your name!");
    return;
  }

  // Check if already voted
  for (let monitor in monitors) {
    if (monitors[monitor].some(voter => voter.name === name)) {
      alert(`${name} has already voted!`);
      return;
    }
  }

  // Save to API
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, monitor: selectedMonitor }),
  });

  if (response.ok) {
    document.getElementById("studentName").value = "";
    loadVotes(); // refresh data
  }
}

// Delete a vote (DELETE)
async function deleteVote(monitor, id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadVotes();
}

// Display data
function updateDisplay() {
  const container = document.getElementById("candidates");
  container.innerHTML = "";
  let total = 0;

  for (let monitor in monitors) {
    const section = document.createElement("div");
    section.innerHTML = `
      <div class="candidate">${monitor}</div>
      <div>Total ${monitors[monitor].length}</div>
    `;

    monitors[monitor].forEach(voter => {
      const voterDiv = document.createElement("div");
      voterDiv.classList.add("voter");
      voterDiv.innerHTML = `
        ${voter.name} 
        <button class="delete-btn" onclick="deleteVote('${monitor}', '${voter.id}')">Delete</button>
      `;
      section.appendChild(voterDiv);
    });

    container.appendChild(section);
    total += monitors[monitor].length;
  }

  document.getElementById("totalVotes").innerText = `Total Votes: ${total}`;
}

// Load votes when page opens
loadVotes();
