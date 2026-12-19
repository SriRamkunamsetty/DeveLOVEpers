import { L } from './make.js'
import { foundations } from './cloud-foundations.js'
import { awsDiagram } from './cloud-visuals.js'

export default {
  'aws-cloud': [
    ...foundations(),
    L('Meet AWS and its command line',
      'AWS offers cloud services such as EC2 for virtual machines and S3 for objects. The AWS CLI lets you work with services by typing commands.',
      'A team can use the console to explore a service and the CLI to repeat a read operation.',
      `# Run in a terminal with the AWS CLI already set up.
aws --version
aws configure get region
aws s3 ls`,
      'f:Check CLI>Check selected region>List available buckets>Choose a service',
      { try: 'Use a learning account with an existing CLI setup. A missing region can mean no default region is set.',
        links: [['AWS service overview', 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html'], ['AWS CLI guide', 'https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html']] }),
    L('Store files with Amazon S3',
      'An S3 bucket holds objects. Each object has a key, which is its name in the bucket. You can copy a file to a bucket and read it back.',
      'A shop can keep product photos in a bucket and use each photo key in its product record.',
      `# Replace YOUR_BUCKET with a bucket you own for this lab.
# This uploads a local file, which may incur charges.
aws s3 cp product.txt s3://YOUR_BUCKET/products/product.txt
aws s3 ls s3://YOUR_BUCKET/products/
aws s3 cp s3://YOUR_BUCKET/products/product.txt downloaded.txt`,
      'f:Make product.txt>Copy it to S3>List the object key>Copy it back',
      { try: 'Create product.txt with a short product name first. Use your own lab bucket and remove only the lab objects when finished.',
        links: [['S3 CLI examples', 'https://docs.aws.amazon.com/cli/latest/userguide/cli-services-s3-commands.html']] }),
    L('Create and clean up a storage lab',
      'A lab bucket gives you a place to practice copying files. Creating a bucket and storing data can cost money. Use a unique name and keep track of what you create.',
      'A student can upload one small text file, read it back and then remove the lab file.',
      `# Replace YOUR_BUCKET with a unique bucket name and REGION with your region.
aws s3 mb s3://YOUR_BUCKET --region REGION
aws s3 cp product.txt s3://YOUR_BUCKET/product.txt
aws s3 cp s3://YOUR_BUCKET/product.txt downloaded.txt
# After reviewing the names, remove the lab file and empty bucket.
aws s3 rm s3://YOUR_BUCKET/product.txt
aws s3 rb s3://YOUR_BUCKET`, 'f:Review cost and name>Create lab bucket>Copy and read file>Remove your lab resources',
      { try: 'Create product.txt before uploading. Run each command separately with your own lab values. The final command only removes an empty bucket.',
        links: [['Create an S3 bucket', 'https://docs.aws.amazon.com/cli/latest/reference/s3/mb.html']] }),
    L('Virtual machines and disks with EC2',
      'An EC2 instance is a virtual machine. An EBS volume is a disk that can be attached to an instance. The instance and disk have their own settings.',
      'A reporting app can run on an instance and keep working files on a disk.',
      `# Read the instances in the selected region.
aws ec2 describe-instances  --query "Reservations[].Instances[].[InstanceId,InstanceType,State.Name]"  --output table`,
      'f:Choose a region>Read instance list>Compare type and state>Plan the next change',
      { try: 'Compare the list in the console with the command output. Learn the difference between stopping and terminating your own lab instance before changing it.',
        links: [['EC2 instance command', 'https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html']] }),
    L('Relational data with Amazon RDS',
      'RDS runs managed relational databases. A table has rows and columns. SQL asks the database for the rows or totals you need.',
      'An order system can store orders in a table and calculate sales by day.',
      `-- PostgreSQL example. Run in a local practice database or an RDS PostgreSQL database.
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  amount NUMERIC(10, 2) NOT NULL
);
INSERT INTO orders (id, amount) VALUES (1, 80), (2, 120);
SELECT SUM(amount) AS total_sales FROM orders;`,
      'f:Create orders table>Add two orders>Ask for the sum>Read 200',
      { out: 'total_sales = 200.00', try: 'Add a third order and calculate the new total. Compare a table row with an S3 object.' }),
    L('Fast key lookups with DynamoDB',
      'DynamoDB stores items in tables. A primary key identifies an item. Choose keys around the questions the app needs to ask.',
      'A delivery app can look up one order by its order ID.',
      `# This example assumes a table with a string partition key named id.
aws dynamodb get-item  --table-name YOUR_TABLE  --key '{"id":{"S":"order-42"}}'`,
      'f:Receive order ID>Look up the key>Read the item>Show order details',
      { try: 'Use a table in your lab with the stated key. Change the ID to one that is missing and compare the response.',
        links: [['DynamoDB get-item', 'https://docs.aws.amazon.com/cli/latest/reference/dynamodb/get-item.html']] }),
    L('Run a function with AWS Lambda',
      'Lambda runs code in response to an event. The handler receives the event and returns a result. You can call the same function locally with a sample event.',
      'A shop can calculate the total for a new order in a small function.',
      `# Save as lambda_function.py.
def lambda_handler(event, context):
    price = int(event["price"])
    quantity = int(event["quantity"])
    return {"total": price * quantity}

if __name__ == "__main__":
    print(lambda_handler({"price": 80, "quantity": 3}, None))`,
      'f:Receive order event>Read price and quantity>Calculate total>Return result',
      { out: "{'total': 240}", try: 'Run python lambda_function.py. Add a sample with quantity 1. For a Lambda lab, use the official Python handler guide.',
        links: [['Python Lambda handlers', 'https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html']] }),
    L('Invoke a deployed Lambda function',
      'The Lambda CLI can send a sample event to an existing function. The result is written to a local file. A local run of the handler is a useful first step.',
      'A team can invoke its lab order function with the same sample used on a laptop.',
      `# Create event.json with {"price":80,"quantity":3}.
# Replace YOUR_FUNCTION with your deployed lab function name.
aws lambda invoke --function-name YOUR_FUNCTION --payload fileb://event.json response.json
python -m json.tool response.json`, 'f:Run handler locally>Deploy lab function>Invoke with sample event>Read response file',
      { try: 'Use the official Python deployment guide to create your lab function from lambda_function.py. Check costs and remove the lab function when finished.',
        links: [['Lambda Python deployment guide', 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-python.html']] }),
    L('Build an HTTP response',
      'API Gateway can send an HTTP request to a Lambda function. A proxy response includes a status code and a body. JSON turns values into text for the response.',
      'A mobile shop app can request the price of a product from an API.',
      `# Save as api_handler.py. Example response for a Lambda proxy integration.
import json

def lambda_handler(event, context):
    product = {"id": 7, "name": "Notebook", "price": 80}
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps(product),
    }

if __name__ == "__main__":
    print(lambda_handler({}, None)["body"])`,
      'f:App sends request>API Gateway calls function>Function returns JSON>App reads product',
      { try: 'Return a different product. Explain what the status code and body tell the app.' }),
    L('Move work with Amazon SQS',
      'A queue holds messages until a worker reads them. A message may be delivered more than once, so a worker should avoid doing the same job twice.',
      'An order service can queue a receipt job while the customer sees an order confirmation.',
      `# Local model of a worker. A real app stores completed IDs durably.
def process(message, completed):
    job_id = message["job_id"]
    if job_id in completed:
        return "already done"
    completed.add(job_id)
    return "receipt prepared"

done = set()
job = {"job_id": "receipt-42"}
print(process(job, done))
print(process(job, done))`,
      'f:Order arrives>Queue holds job>Worker handles job>Record completion',
      { out: 'receipt prepared\nalready done', try: 'Explain why the set is only a local example. Design a durable record for a worker that restarts.' }),
    L('Run a container on ECS',
      'A container packages an app and its runtime. ECS runs containers as tasks. Fargate is an option that runs tasks without you managing the underlying servers.',
      'A small product API can run as a container task.',
      `# Dockerfile beside app.py. Build locally with docker build -t cloud-demo .
FROM python:3.12-slim
WORKDIR /app
COPY app.py .
CMD ["python", "app.py"]`,
      'f:Write app.py>Build container image>Run a local container>Plan an ECS task',
      { try: 'Use the HTTP app in the portfolio lesson as app.py. Build the image locally and follow the ECS guide to plan a lab deployment.',
        links: [['ECS introduction', 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html']] }),
    L('Read CloudWatch logs and metrics',
      'CloudWatch can collect logs and metrics from AWS services and apps. A metric chart shows change over time. Logs give details about individual events.',
      'A team can compare a slow response chart with the log messages from the same time.',
      `# CloudWatch Logs Insights query for a selected log group.
fields @timestamp, @message
| sort @timestamp desc
| limit 20`,
      'f:Choose log group>Set time range>Read recent events>Compare with a metric',
      { try: 'Run this query in a lab log group. Add a duration field to your app logs and explain how you would compare it with a latency chart.',
        links: [['CloudWatch overview', 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html']] }),
    L('Cache content with CloudFront',
      'A content delivery network can keep copies of content near viewers. A cache can save repeated work. The time a copy stays useful depends on the content.',
      'A shop can serve the same product image to many visitors from a cache.',
      `# Local example of reusing a calculated value.
from functools import lru_cache

@lru_cache(maxsize=20)
def image_label(product_id):
    return "Product image " + str(product_id)

print(image_label(7))
print(image_label(7))
print(image_label.cache_info())`,
      'f:Viewer asks for image>Cache has a copy>Return cached copy>Refresh when needed',
      { try: 'Change the product ID and inspect the cache count. Explain why changing content needs a refresh plan.' }),
    L('Scale an application with EC2 Auto Scaling',
      'An Auto Scaling group can change the number of instances as demand changes. A load balancer can spread requests across healthy instances.',
      'A ticket site can plan for a busy sale by measuring the work each instance handles.',
      `from math import ceil

def target_instances(requests, capacity, minimum=2):
    return max(minimum, ceil(requests / capacity))

print(target_instances(250, 100))
print(target_instances(30, 100))`,
      'f:Measure demand>Estimate needed copies>Adjust group size>Watch response time',
      { out: '3\n2', try: 'Use a measured capacity from a load exercise. Explain why a real scaling policy needs time to react.' }),
    L('Coordinate steps with Step Functions',
      'Step Functions can describe a workflow as states. A state can perform work and pass its result to the next state. A simple workflow starts at one named state.',
      'An order workflow can prepare a receipt after it records an order.',
      `{
  "Comment": "A small example workflow",
  "StartAt": "PrepareLabel",
  "States": {
    "PrepareLabel": {
      "Type": "Pass",
      "Result": {"label": "Order received"},
      "End": true
    }
  }
}`,
      'f:Start workflow>Run PrepareLabel>Return result>Finish',
      { try: 'Save this as a state machine definition. Sketch a second step for preparing a receipt and read the Step Functions state language guide.',
        links: [['Step Functions guide', 'https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html']] }),
    L('Describe resources with Terraform',
      'Infrastructure as code describes resources in files. Terraform can show a plan of changes before you apply them. A bucket name must be unique.',
      'A team can review a storage change in a code review before creating a lab bucket.',
      `# main.tf — use a unique name and your chosen region.
terraform {
  required_providers {
    aws = { source = "hashicorp/aws" }
  }
}
variable "region" { type = string }
variable "bucket_name" { type = string }
provider "aws" { region = var.region }
resource "aws_s3_bucket" "lab" {
  bucket = var.bucket_name
}`,
      'f:Write resource file>Initialize Terraform>Review plan>Apply only approved changes',
      { try: 'Set the two variables for your lab. Run terraform init and terraform plan. Applying can cost money. Review the plan and use the official cleanup steps for resources you create.',
        links: [['Terraform AWS tutorial', 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-create']] }),
    L('Plan a repeatable release',
      'A release process takes a change from source code to a running app. A simple pipeline checks the code and builds an artifact before a person or system releases it.',
      'A team can check a Lambda package before uploading a new version.',
      `# Run locally from a folder containing lambda_function.py.
python -m compileall lambda_function.py
python -m zipfile -c function.zip lambda_function.py`,
      'f:Change source code>Check syntax>Build package>Review and release',
      { try: 'Keep build steps in a README. Add automated behavior checks in your own project, then learn how versions and rollback work for your chosen service.' }),
    L('Diagnose a slow application',
      'Start with a clear symptom such as slow requests. Compare timing across the app, database and dependencies. Change one thing and measure again.',
      'A report endpoint may be slow because its database query reads many rows.',
      `# Example measurements in milliseconds.
timings = {"app": 35, "database": 410, "response": 15}
total = sum(timings.values())
slowest = max(timings, key=timings.get)
print("Total:", total, "ms")
print("Slowest part:", slowest)`,
      'f:Measure response time>Find slow step>Change one thing>Measure again',
      { out: 'Total: 460 ms\nSlowest part: database', try: 'Draw a timeline for the three steps. Explain what evidence you would collect before changing the query.' }),
    L('Portfolio project with AWS',
      'Build a small order API in stages. Start with a local function. Add an API route, store orders in a database and watch request timing. Document the cost estimate and how to remove your lab resources.',
      'A reviewer can send a sample order and see its total, then read the diagram and setup steps.',
      `# Save as app.py for the local container lesson.
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/order":
            self.send_error(404)
            return
        body = json.dumps({"id": 42, "total": 240}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(body)

HTTPServer(("0.0.0.0", 8080), Handler).serve_forever()`,
      'f:Run local API>Plan AWS services>Add data and logs>Measure and document',
      { try: 'Run python app.py and open http://localhost:8080/order. Then plan a Lambda and API Gateway version using the earlier handler. Add a data store, sample requests, a cost estimate and cleanup steps to your README.',
        image: awsDiagram, imageAlt: 'AWS order API reference showing API Gateway, Lambda, DynamoDB and CloudWatch.' }),
  ]
}

