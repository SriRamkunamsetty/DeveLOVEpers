import { L } from './make.js'
import { foundations } from './cloud-foundations.js'
import { azureDiagram } from './cloud-visuals.js'

export default {
  'azure-cloud': [
    ...foundations(),
    L('Meet Azure and its command line',
      'Azure runs cloud services in subscriptions. A resource group collects related resources. The Azure CLI lets you read and work with resources from a terminal.',
      'A team can group the resources for a practice app and list them together.',
      `# Use an already configured Azure CLI.
az version
az account show --query name --output tsv
az group list --output table`,
      'f:Check the CLI>Read the current subscription>List resource groups>Choose a lab group',
      { try: 'Check that the subscription is the one you are allowed to use. Find the resource group in the Azure portal.',
        links: [['Azure documentation', 'https://learn.microsoft.com/en-us/azure/'], ['Azure CLI overview', 'https://learn.microsoft.com/en-us/cli/azure/']] }),
    L('Store files in Azure Blob Storage',
      'Blob Storage holds objects called blobs. A storage account contains containers. A blob has a name inside its container.',
      'A shop can keep product photos in a container and record each blob name with the product.',
      `# A local example of a blob name and its address.
account = "exampleaccount"
container = "products"
blob = "images/notebook.png"
address = "https://" + account + ".blob.core.windows.net/" + container + "/" + blob
print(address)`,
      'f:Choose a storage account>Choose a container>Store the photo as a blob>Record its name',
      { try: 'Use the portal and official quickstart with your own lab storage account to upload and download a sample file. Storage and transfer may cost money.',
        links: [['Blob Storage introduction', 'https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction']] }),
    L('Create a storage lab',
      'A resource group can hold the resources for a lab. A storage account holds blob containers. Creating and using an account can create charges.',
      'A student can create a small lab group and storage account, then upload one sample file in the portal.',
      `# Replace the names and region with your own lab values.
az group create --name YOUR_GROUP --location REGION
az storage account create --name YOUR_ACCOUNT --resource-group YOUR_GROUP --location REGION --sku Standard_LRS
az storage account list --resource-group YOUR_GROUP --output table`, 'f:Review cost and location>Create lab group>Create storage account>Try a sample blob',
      { try: 'Use a unique lowercase account name. Upload and download a sample file in the portal. Follow the cleanup guide for the lab resources you created.',
        links: [['Storage account CLI reference', 'https://learn.microsoft.com/en-us/cli/azure/storage/account#az-storage-account-create']] }),
    L('Run virtual machines in Azure',
      'An Azure virtual machine runs an operating system and your apps. A machine has a size and a location. Managed disks hold its disk data.',
      'A reporting tool can run on a virtual machine when it needs control over the operating system.',
      `# Read virtual machines in your lab resource group.
# Replace YOUR_GROUP with the group name.
az vm list --resource-group YOUR_GROUP  --query "[].{Name:name,Location:location,Size:hardwareProfile.vmSize}"  --output table`,
      'f:Choose a resource group>List virtual machines>Compare location and size>Review the app needs',
      { try: 'Compare the list with the portal. Learn which resources may still cost money when a lab machine is stopped.',
        links: [['Azure virtual machines', 'https://learn.microsoft.com/en-us/azure/virtual-machines/overview']] }),
    L('Use a managed SQL database',
      'Azure SQL Database and Azure Database for PostgreSQL are managed database options. SQL stores related rows in tables. A query can calculate a total.',
      'An order app can save each order and ask for the total sales.',
      `-- A local SQL practice example.
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  amount DECIMAL(10, 2) NOT NULL
);
INSERT INTO orders (id, amount) VALUES (1, 80), (2, 120);
SELECT SUM(amount) AS total_sales FROM orders;`,
      'f:Create orders table>Add two orders>Ask for the sum>Read 200',
      { try: 'Run this in a local SQL practice database. Add a third order and explain the result.',
        links: [['Azure SQL Database overview', 'https://learn.microsoft.com/en-us/azure/azure-sql/database/sql-database-paas-overview']] }),
    L('Model documents with Cosmos DB',
      'Azure Cosmos DB supports several data models and APIs. In the NoSQL API, items can hold JSON data. A partition key helps group items.',
      'A product catalog can store items with different details, such as a notebook size or a pen color.',
      `# Local JSON model for a catalog item.
import json

item = {"id": "product-7", "category": "stationery",
        "name": "Notebook", "pages": 120}
print(json.dumps(item))
print("Example partition value:", item["category"])`,
      'f:Read product item>Find its category>Group related items>Plan the lookup',
      { try: 'Add a pen with a color field. Explain which field your app would use for frequent lookups before choosing a partition key.',
        links: [['Cosmos DB overview', 'https://learn.microsoft.com/en-us/azure/cosmos-db/introduction']] }),
    L('Run a function with Azure Functions',
      'Azure Functions runs code when a trigger occurs. An HTTP trigger runs for an HTTP request. A function can return a small result.',
      'A shop can calculate an order total when an app sends price and quantity.',
      `# Save as function_app.py in a Python v2 Functions project.
import azure.functions as func
import json

app = func.FunctionApp()

@app.route(route="total", methods=["POST"])
def total(req: func.HttpRequest) -> func.HttpResponse:
    try:
        data = req.get_json()
        result = int(data["price"]) * int(data["quantity"])
    except (ValueError, KeyError, TypeError):
        return func.HttpResponse("Invalid order", status_code=400)
    return func.HttpResponse(
        json.dumps({"total": result}),
        mimetype="application/json"
    )`,
      'f:Receive HTTP request>Read order values>Calculate total>Return JSON',
      { try: 'Use the Azure Functions Python quickstart to create the project and run it locally. Send JSON with price 80 and quantity 3.',
        links: [['Azure Functions Python reference', 'https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python']] }),
    L('Host an app with Azure App Service',
      'App Service hosts web apps and APIs. A Python app can use a web framework such as Flask. The same app can run locally first.',
      'A team can host a simple product endpoint for a mobile app.',
      `# Save as app.py and install Flask locally.
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/product")
def product():
    return jsonify(id=7, name="Notebook", price=80)

if __name__ == "__main__":
    app.run(port=8080)`,
      'f:Start local app>Request product>Return JSON>Plan App Service deployment',
      { try: 'Run python app.py and open http://localhost:8080/product. For an Azure lab, add Flask and Gunicorn to requirements.txt and follow the Python App Service quickstart.',
        links: [['Deploy Python to App Service', 'https://learn.microsoft.com/en-us/azure/app-service/quickstart-python']] }),
    L('Deploy a web app from the CLI',
      'The Azure CLI can build and deploy a local web app using App Service. A plan determines the resources used by the app. Review the cost before creating a plan.',
      'A team can use the same source folder for a repeatable lab deployment.',
      `# Run in the app folder after reading the quickstart.
# Replace the names and region with your own lab values.
# This command can create billable resources.
az webapp up --name YOUR_APP --resource-group YOUR_GROUP  --location REGION
az webapp show --name YOUR_APP --resource-group YOUR_GROUP  --query defaultHostName --output tsv`,
      'f:Prepare app files>Review plan costs>Deploy the app>Read its host name',
      { try: 'Use an app name that is available. Follow the official guide for supported runtimes and cleanup of the lab resources you create.',
        links: [['Azure webapp up reference', 'https://learn.microsoft.com/en-us/cli/azure/webapp#az-webapp-up']] }),
    L('Send messages with Service Bus',
      'Service Bus can hold messages in a queue. A worker reads a message and completes the work. A repeated message should not repeat the same business action.',
      'An order app can queue receipt work after an order is accepted.',
      `# Local model of a worker. Store completion durably in a real app.
def process(order_id, completed):
    if order_id in completed:
        return "already done"
    completed.add(order_id)
    return "receipt for " + order_id

completed = set()
print(process("42", completed))
print(process("42", completed))`,
      'f:Send order message>Worker reads message>Prepare receipt>Record completion',
      { out: 'receipt for 42\nalready done', try: 'Explain what happens if the worker restarts. Design a durable record of completed orders.',
        links: [['Service Bus overview', 'https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview']] }),
    L('Run containers with Azure Container Apps',
      'A container image packages an app and its runtime. Container Apps runs container revisions. Build and run locally to check startup first.',
      'A product API can use the same container image in a local run and a cloud revision.',
      `# Dockerfile beside app.py and requirements.txt.
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .
CMD ["gunicorn", "--bind", "0.0.0.0:8080", "app:app"]`,
      'f:Write app and requirements>Build image>Run locally>Plan a Container Apps revision',
      { try: 'Use Flask and gunicorn in requirements.txt. Run docker build -t product-api . then docker run --rm -p 8080:8080 product-api.',
        links: [['Container Apps overview', 'https://learn.microsoft.com/en-us/azure/container-apps/overview']] }),
    L('Read Azure Monitor data',
      'Azure Monitor helps collect metrics and logs. A log query can select recent events. Application Insights can show app request timing.',
      'A team can compare a slow request with the events recorded at that time.',
      `// Kusto query for an Application Insights resource using the requests table.
requests
| where timestamp > ago(1h)
| summarize average_duration = avg(duration), count() by bin(timestamp, 5m)
| order by timestamp asc`,
      'f:Choose app data>Set time range>Group request durations>Read the trend',
      { try: 'Run the query in the Application Insights resource. Workspace queries may use a different table and column names.',
        links: [['Application Insights overview', 'https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview']] }),
    L('Plan app scaling',
      'Scaling adds or removes capacity as work changes. App Service and Container Apps offer scaling options. Measure the app before choosing a target.',
      'A ticket app can estimate how many copies it needs for a busy sale.',
      `from math import ceil

def copies_for(load, capacity, minimum=2):
    return max(minimum, ceil(load / capacity))

print(copies_for(250, 100))
print(copies_for(30, 100))`,
      'f:Measure incoming work>Estimate copies>Watch response time>Adjust the target',
      { out: '3\n2', try: 'Explain why a slow database can limit the benefit of adding app copies. Include spare capacity in your plan.' }),
    L('Understand content delivery',
      'A content delivery network can keep copies of content near viewers. Azure Front Door can help deliver web content. A cache needs a plan for changing files.',
      'A shop can reuse a product image for many page visits.',
      `from functools import lru_cache

@lru_cache(maxsize=20)
def image_name(product_id):
    return "image-" + str(product_id) + ".png"

print(image_name(7))
print(image_name(7))
print(image_name.cache_info())`,
      'f:Viewer requests image>Cache checks for a copy>Return the image>Refresh when needed',
      { try: 'Change the ID and read the cache count. Explain when a new image should replace an old copy.',
        links: [['Azure Front Door overview', 'https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview']] }),
    L('Describe resources with Terraform',
      'Terraform stores resource descriptions in files. A plan shows proposed changes. An Azure resource group is a useful first resource to describe.',
      'A team can review a new lab group in a code review before creating it.',
      `# main.tf
terraform {
  required_providers {
    azurerm = { source = "hashicorp/azurerm" }
  }
}
variable "subscription_id" { type = string }
variable "location" { type = string }
provider "azurerm" {
  features {}
  subscription_id = var.subscription_id
}
resource "azurerm_resource_group" "lab" {
  name     = "cloud-learning-lab"
  location = var.location
}`,
      'f:Write resource file>Initialize Terraform>Review plan>Apply approved changes',
      { try: 'Set the variables for your lab and run terraform init and terraform plan. Applying may create resources. Follow the official cleanup guide for your lab.',
        links: [['Terraform on Azure', 'https://learn.microsoft.com/en-us/azure/developer/terraform/overview']] }),
    L('Build a repeatable release',
      'A release process checks source code and builds an artifact. A script can stop when a step fails. A team can run the same steps in a build service.',
      'A team can check a Python app before building its container image.',
      `# build.sh for a shell with Python and Docker installed.
set -eu
python -m compileall app.py
docker build -t product-api .`,
      'f:Change source>Check Python syntax>Build image>Review the release',
      { try: 'Add a behavior check to your own project. Write down how to return to an earlier app version.',
        links: [['Azure Pipelines overview', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines']] }),
    L('Estimate and review costs',
      'Cloud costs depend on the service, location and amount of use. A plan can include app time, storage and data transfer. Compare the estimate with actual usage.',
      'A small shop can compare a machine running all day with an app used for a few hours.',
      `# Example rates only, not Azure prices.
machine_hours = 24
machine_rate = 0.08
app_hours = 6
app_rate = 0.15
print("Machine example", round(machine_hours * machine_rate, 2))
print("App example", round(app_hours * app_rate, 2))`,
      'f:Estimate usage>Check current prices>Compare options>Review actual use',
      { try: 'Use the Azure pricing calculator for a real estimate. Include storage and data transfer.',
        links: [['Azure pricing calculator', 'https://azure.microsoft.com/en-us/pricing/calculator/']] }),
    L('Diagnose a slow application',
      'A slow request can spend time in an app or a database. Measure each part. Change one thing and compare the results.',
      'An order report may be slow because a database query takes most of the time.',
      `timings = {"app": 40, "database": 400, "response": 20}
print("Total ms", sum(timings.values()))
print("Slowest", max(timings, key=timings.get))`,
      'f:Measure request time>Find the slow part>Change one thing>Measure again',
      { out: 'Total ms 460\nSlowest database', try: 'Draw a timeline and list the app logs and database metrics you would need to explain the delay.' }),
    L('Portfolio project with Azure',
      'Build a product API locally. Plan an App Service or Container Apps version, a database and app monitoring. Document the setup, costs and cleanup.',
      'A reviewer can run the API, see the architecture and follow your decisions.',
      `# Save as app.py and install Flask.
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
    app.run(port=8080)`,
      'f:Run local API>Plan Azure app and data>Add monitoring>Document the project',
      { try: 'Run python app.py and open http://localhost:8080/products/7. Replace the local data with a managed database in a later step. Add setup and cost notes to your README.',
        image: azureDiagram, imageAlt: 'Azure product API reference showing App Service, a managed database, Blob Storage and Azure Monitor.' }),
  ]
}

