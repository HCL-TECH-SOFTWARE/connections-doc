# HCL Connections Requirements for db2jcc_license_cu.jar with IBM DB2 v12.1

This guide explains how to handle the `db2jcc_license_cu.jar` requirement when deploying or upgrading HCL Connections with IBM DB2 v12.1.

## Overview
Starting with **IBM DB2 v12.1** (including cumulative special builds and minor versions), the JDBC license file `db2jcc_license_cu.jar` is no longer included in the standard DB2 installation media. 

However, the HCL Connections **Installation Manager (IIM)** and the **Population Wizard** GUI still require this file to validate database connections during the setup process. Without this file, the graphical installers will fail to proceed, even though the underlying DB2 v12.1 driver architecture has changed.

## Prerequisites
* **HCL Connections:** Version 8.0 CR11 or higher.
* **Database:** IBM DB2 v12.1.x.
* **JDBC Driver:** `db2jcc4.jar` (Type 4 driver).

## How to Obtain the License File
Since the file is no longer bundled in the DB2 v12.1 distribution, you must manually download the activation kit from the HCL Software License Portal.

### Download from HCL Software License Portal (MHS)
1. Log in to the [HCL Software License and Download Portal](https://my.hcltechsw.com).
2. Navigate to HCL Connections > Third-Party Software > IBM DB2 for Connections > 12.1.
3. Download the activation kit; it will contain the `db2jcc_license_cu.jar` file.

## Configuration Steps

### 1. Place the File in the DB2 Java Directory
On the database server (or the server where the JDBC client is installed), copy the `db2jcc_license_cu.jar` into the same directory as your `db2jcc4.jar`.
* **Example Path:** `/opt/IBM/db2/V12.1/java/`

### 2. Installer
When running the **HCL Connections IIM Installer** or **Population Wizard**:
* When prompted for the JDBC driver location, point the installer to the directory where you manually placed both `db2jcc4.jar` and `db2jcc_license_cu.jar`. 
* The installer will validate the presence of the license file and allow the installation to continue.

**Resolution:** Ensure the license JAR is physically present in the path provided to the installer. Even if IBM Support indicates the file is deprecated for DB2 12.1, it remains a mandatory requirement for the HCL Connections graphical installation tools.
