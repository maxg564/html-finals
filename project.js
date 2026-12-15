/* Review the draft statements in your own words. Update with actual employee testing before submitting. */
const project = {
  "name": "Juan Samajivito Wiranata",
  "problem": "Tire service businesses need to calculate the cost and profit of each job before giving customers a price. Manual calculations can take time and make it easy to miss expenses.",
  "discovery": "My family runs a tire service business, and I have helped review its business records. I chose to focus on how tire prices, labor, and other expenses affect each service quote.",
  "fixed": "Employees can enter the job details and see the total cost, customer price, and profit in under one minute. The results should match a manual calculation.",
  "used": "The calculator was tested in a browser using a fictional job that involved replacing two tires and two valves. It has not yet been tested by an employee on a real customer job.",
  "worked": "The demo calculated a customer price of Rp1,910,000, a total cost of Rp1,450,000, and a profit of Rp460,000 (24.1% margin). These matched the manual calculation. Time savings still need to be measured on a real job.",
  "changed": "During the demo test, a job with expenses but no customer price did not show a clear loss warning. I updated the calculator to warn users when the price does not cover the costs.",
  "thought": "A business can make sales without making enough profit. Knowing the cost of each job before giving a price can help owners make better decisions.",
  "lesson": "Start with a real business problem and build a simple solution. Test the calculations before adding more features.",
  "hardest": "Getting the website online has been a challenge. The website worked locally, but the GitHub and Cloudflare connection still needs to be resolved."
};
document.querySelectorAll('[data-project]').forEach(el => { el.textContent = project[el.dataset.project] || ''; });
