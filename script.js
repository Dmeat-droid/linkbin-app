// Selecting elements
const urlInput = document.getElementById("urlInput");
const tagInput = document.getElementById("tagInput");
const saveBtn = document.getElementById("saveBtn");
const linkList = document.getElementById("linkList");

// 1. Read (load links in startups)
async function loadLinks() {
  const response = await fetch('/links');
  const links = await response.json();

  linkList.innerHTML = "";

  links.forEach(link =>{
    createLinkHTML(link.id, link.url, link.tag);
  });
}

function createLinkHTML(id, url, tag) {
  const newLinkHTML = `
    <li class="link-item" id="link-${id}">
      <div class="link-info>
        <span class="the-tag">${tag}</span>
        <a href="${url}" target="_blank">${url}</a>
      </div>
      <button class="delete-btn" onclick="deleteLink(${id})">x</button>  
    </li>
  `;
  linkList.innerHTML += newLinkHTML;
}

// 2. CREATE (Save a new link)
async function addLink() {
  const url = urlInput.value;
  const tag = tagInput.value;
  
  if (url === "") {alert("Enter an URL!"); return; }
  
  //send data to server
  const response = await fetch("/links",{
    method:'POST',
    headers:{ 'Content-Type': 'application/json'},
    body: JSON.stringify({url: url, tag: tag })
  });

  const savedLink = await response.json();

  createLinkHTML(savedLink.id, savedLink.url, savedLink.tag);

  urlInput.value="";
  tagInput.value="";
}

// 3. Delete (remove a link)
async function deleteLink(id) {
  await fetch(`/links/${id}`, {
    method: 'DELETE'
  });

  document.getElementById(`link-${id}`).remove();
}

// 4. Initialization
saveBtn.addEventListener("click", addLink);

loadLinks();