import { L } from './make.js'
import { foundations } from './cloud-foundations.js'
import { gcpDiagram } from './cloud-visuals.js'

export default {
  'gcp-cloud': [
    ...foundations(),
    L('Meet Google Cloud and its command line',
      'Google Cloud runs services inside projects. A project groups resources. The gcloud command line can show the project you are using.',
      'A team can keep a practice app in its own project and compare it with the project used by the live app.',
      `# Use an already configured Google Cloud CLI.
gcloud version
gcloud config get-value project
gcloud projects list`,
      'f:Check gcloud>Read current project>List available projects>Choose a lab project',
      { try: 'Confirm which project your CLI shows before running any lab command. Use a project you are allowed to work in.',
        links: [['Google Cloud overview', 'https://cloud.google.com/docs/overview'], ['gcloud overview', 'https://cloud.google.com/sdk/gcloud']] }),
    L('Store files in Cloud Storage',
      'Cloud Storage keeps objects in buckets. An object has a name and data. A bucket name must be unique across Cloud Storage.',
      'A photo app can keep original images as objects and save their names in a database.',
      `# Replace YOUR_BUCKET with your own lab bucket.
# Make product.txt locally first. Uploading may incur charges.
gcloud storage cp product.txt gs://YOUR_BUCKET/products/product.txt
gcloud storage ls gs://YOUR_BUCKET/products/
gcloud storage cp gs://YOUR_BUCKET/products/product.txt downloaded.txt`,
      'f:Make product.txt>Copy it to a bucket>List object names>Download a copy',
      { try: 'Compare product.txt with downloaded.txt. Remove only the lab object when finished.',
        links: [['Cloud Storage overview', 'https://cloud.google.com/storage/docs/introduction']] }),
    L('Create and clean up a storage lab',
      'A lab bucket gives you a place to practice copying files. Choose a unique bucket name and a location. Storage and transfer can create charges.',
      'A student can upload a small text file, download it and remove the lab copy.',
      `# Replace YOUR_BUCKET and REGION with your lab values.
gcloud storage buckets create gs://YOUR_BUCKET --location=REGION
gcloud storage cp product.txt gs://YOUR_BUCKET/product.txt
gcloud storage cp gs://YOUR_BUCKET/product.txt downloaded.txt
# Review the names before removing your lab file and empty bucket.
gcloud storage rm gs://YOUR_BUCKET/product.txt
gcloud storage buckets delete gs://YOUR_BUCKET`, 'f:Review cost and location>Create bucket>Copy and read file>Remove lab resources',
      { try: 'Make product.txt first. Run each command separately in your lab project. Check that you have the correct bucket before removing it.',
        links: [['Create a Cloud Storage bucket', 'https://cloud.google.com/sdk/gcloud/reference/storage/buckets/create']] }),
    L('Run virtual machines with Compute Engine',
      'Compute Engine runs virtual machines. A machine has a size, a location and disks. You can list machines in a project.',
      'A team might run an older report tool on a virtual machine while building a new app.',
      `# Read the instances in the selected project.
gcloud compute instances list --format="table(name,zone,machineType,status)"`,
      'f:Select project>Read machine list>Compare zone and size>Review running state',
      { try: 'Compare the CLI output with the console. Learn how running and stopped machines differ in cost before making a lab machine.',
        links: [['Compute Engine overview', 'https://cloud.google.com/compute/docs/overview']] }),
    L('Use a managed SQL database',
      'Cloud SQL runs managed relational databases such as PostgreSQL. SQL lets you create tables and ask questions about rows.',
      'An order app can store each order and calculate the total value of orders.',
      `-- PostgreSQL example. Run in a local practice database first.
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  amount NUMERIC(10, 2) NOT NULL
);
INSERT INTO orders (id, amount) VALUES (1, 80), (2, 120);
SELECT SUM(amount) AS total_sales FROM orders;`,
      'f:Create orders table>Add two orders>Ask for the sum>Read 200',
      { out: 'total_sales = 200.00', try: 'Add an order and predict the new total. Compare Cloud SQL with storing one file per order.',
        links: [['Cloud SQL overview', 'https://cloud.google.com/sql/docs/introduction']] }),
    L('Query large data with BigQuery',
      'BigQuery runs SQL over data for analysis. A query can group many rows into a useful report. The example uses small data written inside the query.',
      'A sales team can total orders by city for a daily report.',
      `-- BigQuery GoogleSQL example.
WITH orders AS (
  SELECT * FROM UNNEST([
    STRUCT("Pune" AS city, 80 AS amount),
    STRUCT("Pune" AS city, 120 AS amount),
    STRUCT("Delhi" AS city, 50 AS amount)
  ])
)
SELECT city, SUM(amount) AS total
FROM orders
GROUP BY city
ORDER BY total DESC;`,
      'f:Read order rows>Group by city>Sum amounts>Show city totals',
      { try: 'Predict the two totals. For real tables, use the query estimate and pricing guide before running large queries.',
        links: [['BigQuery introduction', 'https://cloud.google.com/bigquery/docs/introduction']] }),
    L('Build a web service with Cloud Run',
      'Cloud Run runs a container that handles requests. A web service listens on the port supplied by the platform. You can run the same app locally.',
      'A shop can use a small web service to return a product price.',
      `# Save as main.py. Install Flask in your local Python environment.
import os
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/product")
def product():
    return jsonify(id=7, name="Notebook", price=80)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))`,
      'f:Start web service>Receive product request>Return JSON>Show product',
      { try: 'Run python main.py and open http://localhost:8080/product. For a Cloud Run lab, add requirements.txt with flask and gunicorn, then follow the Python deployment guide.',
        links: [['Cloud Run Python quickstart', 'https://cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-python-service']] }),
    L('Deploy a Cloud Run service',
      'The gcloud source deploy command builds and deploys a service from a local folder. A region is required. Building and running can create charges.',
      'A team can deploy a new version of its product API from the same folder used locally.',
      `# In the folder with main.py and requirements.txt.
# requirements.txt contains flask and gunicorn on separate lines.
# Replace REGION with a supported region for your lab.
gcloud run deploy product-api --source . --region REGION
gcloud run services describe product-api --region REGION  --format="value(status.url)"`,
      'f:Prepare source folder>Build service>Deploy revision>Read service URL',
      { try: 'Use a practice project with the required tools already set up. Review prompts and costs before deploying. Follow the official cleanup steps for your lab service and build artifacts.',
        links: [['Deploy from source', 'https://cloud.google.com/run/docs/deploying-source-code']] }),
    L('Run an event function',
      'A function handles a small task when an event or request arrives. The Python Functions Framework can run an HTTP function locally.',
      'A calculator function can return the total for an order sent in a request.',
      `# Save as main.py. Install functions-framework and run:
# functions-framework --target=order_total --port=8080
import functions_framework

@functions_framework.http
def order_total(request):
    data = request.get_json(silent=True) or {}
    price = int(data.get("price", 0))
    quantity = int(data.get("quantity", 1))
    return {"total": price * quantity}`,
      'f:Receive HTTP request>Read order values>Calculate total>Return JSON',
      { try: 'Send a local JSON request with price 80 and quantity 3. For deployment, follow the Cloud Run functions Python guide.',
        links: [['Cloud Run functions guide', 'https://cloud.google.com/run/docs/functions/overview']] }),
    L('Send work through Pub/Sub',
      'A publisher sends a message to a topic. A subscription receives messages from that topic. A worker should handle a repeated message without repeating the business action.',
      'An order app can publish an order event and let a separate worker prepare a receipt.',
      `# Local example of a worker receiving a decoded message.
def prepare_receipt(message, completed):
    order_id = message["order_id"]
    if order_id in completed:
        return "already done"
    completed.add(order_id)
    return "receipt for " + order_id

completed = set()
print(prepare_receipt({"order_id": "42"}, completed))
print(prepare_receipt({"order_id": "42"}, completed))`,
      'f:Publish order event>Subscription receives it>Worker prepares receipt>Record completion',
      { out: 'receipt for 42\nalready done', try: 'A real worker needs durable completion data. Draw what happens if the same message arrives twice.',
        links: [['Pub/Sub overview', 'https://cloud.google.com/pubsub/docs/overview']] }),
    L('Schedule a recurring job',
      'Cloud Scheduler can run a job on a schedule. A cron expression has fields for minute, hour, day, month and weekday. The time zone matters.',
      'A reporting team can schedule a daily report at 9 in the morning in its chosen time zone.',
      `# Cron examples for a scheduler.
# minute hour day-of-month month day-of-week
0 9 * * *
# Every day at 09:00 in the configured time zone.
*/15 * * * *
# Every 15 minutes.`,
      'f:Choose schedule>Set time zone>Run report job>Review the result',
      { try: 'Write a cron expression for every Monday at 08:00. Check it against the scheduler guide before using it.',
        links: [['Cloud Scheduler cron format', 'https://cloud.google.com/scheduler/docs/configuring/cron-job-schedules']] }),
    L('Read logs and metrics',
      'Cloud Logging stores log entries. Cloud Monitoring shows metrics such as request count and latency. A time range helps you compare related events.',
      'A team can look at a slow Cloud Run request and compare it with app log messages.',
      `# Read recent Cloud Run log entries in your selected project.
gcloud logging read 'resource.type="cloud_run_revision"'  --limit=20 --format=json`,
      'f:Choose project and time>Read service logs>Compare latency chart>Record findings',
      { try: 'Add a duration log to your local app. Describe the metric you would watch during a busy hour.',
        links: [['Cloud Monitoring overview', 'https://cloud.google.com/monitoring/docs/monitoring-overview']] }),
    L('Scale a service with care',
      'Cloud Run can run more instances as requests increase. Concurrency is the number of requests an instance can handle at once. Measure your app before choosing a limit.',
      'A ticket app can compare response time with the number of requests each instance handles.',
      `from math import ceil

def rough_instances(requests_at_once, per_instance):
    return ceil(requests_at_once / per_instance)

print(rough_instances(75, 25))
print(rough_instances(75, 15))`,
      'f:Measure request load>Estimate instance capacity>Observe response times>Adjust limits',
      { out: '3\n5', try: 'This is a planning estimate. Explain how a slow database could limit the benefit of adding app instances.' }),
    L('Run a container locally',
      'A container image holds an app and its runtime. Docker can build an image from a Dockerfile. A local run helps catch startup problems before a cloud deployment.',
      'A team can build the same product API image on a laptop and in a release process.',
      `# Dockerfile beside main.py and requirements.txt.
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py .
CMD ["python", "main.py"]`,
      'f:Write Dockerfile>Build image>Run local container>Review app output',
      { try: 'Run docker build -t product-api . then docker run --rm -p 8080:8080 product-api. Use the Cloud Run lesson for the app and requirements.' }),
    L('Describe resources with Terraform',
      'Terraform reads resource files and makes a plan. A plan shows proposed changes. A storage bucket needs a unique name and a location.',
      'A team can review a bucket change in a pull request before creating it.',
      `# main.tf
terraform {
  required_providers {
    google = { source = "hashicorp/google" }
  }
}
variable "project" { type = string }
variable "bucket_name" { type = string }
variable "location" { type = string }
provider "google" { project = var.project }
resource "google_storage_bucket" "lab" {
  name = var.bucket_name
  location = var.location
}`,
      'f:Write resource file>Initialize Terraform>Review plan>Apply approved changes',
      { try: 'Set your lab variables and run terraform init and terraform plan. Applying may create billable resources. Use the official cleanup steps for your own lab.',
        links: [['Google Cloud Terraform guide', 'https://cloud.google.com/docs/terraform']] }),
    L('Build a repeatable release',
      'A release process checks source code and creates an artifact. A small script can stop when a command fails. A team can run the same steps in a build service.',
      'A team can check a Python service before building its container image.',
      `# build.sh for a shell with Python and Docker installed.
set -eu
python -m compileall main.py
docker build -t product-api .`,
      'f:Change source>Check Python syntax>Build image>Review release result',
      { try: 'Add a behavior check to the project and document how to return to a previous Cloud Run revision.',
        links: [['Cloud Build overview', 'https://cloud.google.com/build/docs/overview']] }),
    L('Understand event and data choices',
      'A message queue or topic separates work between services. A SQL database holds related records. Object storage holds files. Choose the tool that fits each kind of data.',
      'A photo service can save a file, record its details and send a message to a thumbnail worker.',
      `# A local model of the data passed between stages.
photo = {"name": "photo.png", "size_bytes": 1200}
record = {"id": 7, "object_name": photo["name"]}
event = {"record_id": record["id"]}
print(record)
print(event)`,
      'f:Store photo object>Save photo record>Publish record ID>Worker reads event',
      { try: 'Draw the flow using Cloud Storage, Cloud SQL and Pub/Sub. Explain what the worker does if it receives the same event twice.' }),
    L('Plan for busy and quiet periods',
      'A system needs enough capacity for busy periods. It also needs a way to handle a failed component. Compare cost and response time using measured data.',
      'A small shop can compare a service that scales with traffic against a machine that runs all day.',
      `# Illustrative rates, not Google Cloud prices.
hours = 24
machine_rate = 0.08
active_hours = 6
service_rate = 0.15
print("Machine example", round(hours * machine_rate, 2))
print("Service example", round(active_hours * service_rate, 2))`,
      'f:Estimate usage>Compare options>Check failure behavior>Measure in a lab',
      { try: 'Use the current pricing calculator for a real estimate. Add storage and data transfer to the estimate.',
        links: [['Google Cloud pricing calculator', 'https://cloud.google.com/products/calculator']] }),
    L('Diagnose a slow service',
      'A slow request can spend time in the app, database or another service. Record the time for each part. Change one part and compare the result.',
      'A report endpoint may spend most of its time reading rows from Cloud SQL.',
      `timings = {"app": 30, "database": 420, "response": 20}
print("Total ms", sum(timings.values()))
print("Slowest", max(timings, key=timings.get))`,
      'f:Measure the request>Find the slow part>Change one thing>Measure again',
      { out: 'Total ms 470\nSlowest database', try: 'Draw a timeline and list the logs or metrics that would support your conclusion.' }),
    L('Portfolio project with Google Cloud',
      'Build a product API locally, then plan a Cloud Run version. Add a database for products, logs for requests and a repeatable build. Write down the steps and costs.',
      'A reviewer can run the API, open the architecture diagram and read your choices.',
      `# Save as main.py and install Flask.
import os
from flask import Flask, jsonify

app = Flask(__name__)
products = {7: {"id": 7, "name": "Notebook", "price": 80}}

@app.get("/products/<int:product_id>")
def get_product(product_id):
    product = products.get(product_id)
    if product is None:
        return jsonify(error="Product not found"), 404
    return jsonify(product)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))`,
      'f:Run local API>Plan Cloud Run and data>Measure requests>Document the project',
      { try: 'Run python main.py and open http://localhost:8080/products/7. Replace the local data with Cloud SQL in a later step. Add setup, cost and cleanup notes to your README.',
        image: gcpDiagram, imageAlt: 'Google Cloud product API reference with Cloud Run, Cloud SQL, Cloud Storage and Cloud Monitoring.' }),
  ]
}

