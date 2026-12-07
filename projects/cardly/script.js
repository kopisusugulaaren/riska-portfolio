/* Cardly — builds a vCard (.vcf) from the contact details and downloads it.
   Edit CONTACT to change the card owner. The page text should match these values. */

const CONTACT = {
  firstName: "Maya",
  lastName: "Hartono",
  title: "Product Designer",
  company: "Northlight Studio",
  phone: "+15550142233",
  email: "maya@northlight.example",
  website: "https://northlight.example",
  socials: [
    { type: "LinkedIn", url: "https://www.linkedin.com/" },
    { type: "Instagram", url: "https://www.instagram.com/" }
  ]
};

const toast = document.getElementById("toast");
function say(text) {
  toast.textContent = text;
  clearTimeout(say.timer);
  say.timer = setTimeout(() => { toast.textContent = ""; }, 3500);
}

/* vCard text values must escape backslash, comma, semicolon and new lines */
function vEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
}

function buildVCard(c) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${vEscape(c.lastName)};${vEscape(c.firstName)};;;`,
    `FN:${vEscape(c.firstName + " " + c.lastName)}`,
    `ORG:${vEscape(c.company)}`,
    `TITLE:${vEscape(c.title)}`,
    `TEL;TYPE=CELL:${c.phone}`,
    `EMAIL;TYPE=INTERNET:${c.email}`,
    `URL:${c.website}`,
    ...c.socials.map((s) => `X-SOCIALPROFILE;TYPE=${s.type.toLowerCase()}:${s.url}`),
    "END:VCARD"
  ];
  return lines.join("\r\n"); // vCard requires CRLF line endings
}

document.getElementById("save-contact").addEventListener("click", () => {
  const blob = new Blob([buildVCard(CONTACT)], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${CONTACT.firstName}-${CONTACT.lastName}.vcf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  say("Contact file downloaded — open it to add Maya to your contacts.");
});

document.getElementById("share").addEventListener("click", async () => {
  const data = { title: `${CONTACT.firstName} ${CONTACT.lastName}`, text: `${CONTACT.title} at ${CONTACT.company}`, url: location.href };
  try {
    if (navigator.share) {
      await navigator.share(data);
    } else {
      await navigator.clipboard.writeText(location.href);
      say("Link copied to clipboard.");
    }
  } catch (err) {
    if (err && err.name !== "AbortError") say("Could not share — copy the address bar link instead.");
  }
});
