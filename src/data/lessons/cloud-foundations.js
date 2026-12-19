import { L } from './make.js'

// Shared lessons are reused by each provider path.
export function foundations() {
  return [
    L('What is cloud computing?',
      'The cloud is a way to use computers and storage over a network. A provider runs the physical equipment. You choose and use services when you need them.',
      'A small shop can host its order app on rented computing resources instead of buying a server for the shop.',
      `# A local model of a cloud bill. Save as usage.py and run with Python.
usage_hours = 4
example_rate = 0.05  # sample dollars per hour, not a provider price
print("Example cost:", round(usage_hours * example_rate, 2))`,
      'f:Shop needs an app>Choose a cloud service>Run the app>Pay for measured use',
      { out: 'Example cost: 0.2', try: 'Change the hours to 10. Explain what the provider runs and what the shop still manages.' }),
    L('Regions and zones',
      'A region is a group of cloud locations in an area. Many services offer zones inside a region. A zone is a separate location used to run resources.',
      'A ticket app serving people in India might compare nearby regions for response time and service availability.',
      `# This is a planning example, not a provider region list.
locations = [
    {"name": "near users", "delay_ms": 40},
    {"name": "far from users", "delay_ms": 160},
]
best = min(locations, key=lambda item: item["delay_ms"])
print(best["name"])`,
      'v:Region A=Zone 1,Zone 2|Region B=Zone 1,Zone 2',
      { out: 'near users', try: 'Look up the regions and zones for your chosen service. Check that the service is available in the region you want.' }),
    L('Compute choices',
      'A virtual machine runs an operating system. A container runs an app with its needed files. A function runs a small piece of code when an event arrives.',
      'A video team might use a virtual machine for a long running tool and a function to process a new file.',
      `# A local function models an event driven job.
def make_label(event):
    return "File received: " + event["file"]

print(make_label({"file": "photo.png"}))`,
      'v:Virtual machine=Operating system,App runs there|Function=Event arrives,Code runs',
      { out: 'File received: photo.png', try: 'List which of the three compute choices fits a website, a scheduled report and a file event. Explain each choice.' }),
    L('Files, disks and databases',
      'Object storage keeps files as objects with names. A disk holds data for a machine. A database stores data you can query, such as orders and customers.',
      'A shop can keep product photos as objects and store prices in a database table.',
      `import json

product = {"id": 7, "name": "Notebook", "price": 80}
print(json.dumps(product))
print("Price:", product["price"])`,
      'f:Product arrives>Save photo as an object>Store price in a table>Read product details',
      { try: 'Draw where a photo, a database row and a virtual machine disk belong in a shopping app.' }),
    L('How an app request travels',
      'A browser asks for a page. A name can point to a service address. The service reads the request and sends a response. A database may supply the data.',
      'When someone opens a timetable, the app asks a service for departures and displays the result.',
      `from urllib.parse import urlparse

url = urlparse("https://example.com/departures?day=Monday")
print(url.hostname)
print(url.path)
print(url.query)`,
      'f:Browser asks for page>Name finds service>Service reads data>Browser shows response',
      { out: 'example.com\n/departures\nday=Monday', try: 'Change the path to /orders. Label the name, path and query in the example.' }),
    L('Scale and availability',
      'Scaling means changing how much work a system can handle. More copies can share work. Using separate locations can help a service keep working when one location fails.',
      'A food app needs more capacity at lunch than early in the morning.',
      `from math import ceil

requests_per_second = 240
capacity_per_copy = 80  # example measurement
copies = ceil(requests_per_second / capacity_per_copy)
print("Minimum copies in this example:", copies)`,
      'f:Measure incoming work>Estimate capacity>Add copies>Measure again',
      { out: 'Minimum copies in this example: 3', try: 'Add one spare copy for this example. Explain why a real team measures capacity and checks failure behavior.' }),
    L('Understand cloud costs',
      'Many cloud services charge for use. A bill can include compute time, stored data and data sent out. A budget estimate helps a team plan spending.',
      'A student project can cost more when a large file is downloaded many times.',
      `# Sample rates only. Use the provider calculator for current prices.
usage = {"compute_hours": 12, "stored_gb": 5}
rates = {"compute_hours": 0.04, "stored_gb": 0.02}
total = sum(usage[key] * rates[key] for key in usage)
print("Estimated example cost:", round(total, 2))`,
      'f:Measure usage>Look up current rates>Estimate total>Compare with actual bill',
      { out: 'Estimated example cost: 0.58', try: 'Use the provider pricing calculator before creating resources. Include storage and data transfer. Stop or remove your own lab resources when finished.' }),
    L('Read app logs and metrics',
      'A log is a record of an event. A metric is a number over time, such as response time. Together they help explain how an app is behaving.',
      'A team can see that a report took longer today, then read the matching app log.',
      `import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
logging.info("report finished in %s ms", 320)
logging.warning("report took longer than target")`,
      'f:App does work>Write a log>Plot response time>Review the trend',
      { try: 'Change the duration and add a request count. Keep example logs free of personal data.' }),
  ]
}

