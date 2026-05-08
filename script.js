<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
        content="width=device-width, initial-scale=1.0">

    <title>Advanced File Converter</title>

    <!-- Bootstrap -->

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet">

    <!-- Bootstrap Icons -->

    <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <style>

        body {
            background:
                linear-gradient(
                    135deg,
                    #0f172a,
                    #111827,
                    #1e293b
                );

            color: white;

            font-family: Arial, sans-serif;

            min-height: 100vh;
        }

        .navbar {
            background-color: rgba(0,0,0,0.4);
            backdrop-filter: blur(10px);
        }

        .main-box {

            background-color:
                rgba(255,255,255,0.05);

            backdrop-filter: blur(12px);

            border:
                1px solid rgba(255,255,255,0.1);

            border-radius: 20px;

            padding: 35px;

            margin-top: 40px;

            box-shadow:
                0px 0px 25px rgba(0,191,255,0.2);
        }

        .drop-zone {

            border:
                2px dashed #38bdf8;

            border-radius: 15px;

            padding: 50px;

            text-align: center;

            transition: 0.3s;

            background-color:
                rgba(255,255,255,0.03);
        }

        .drop-zone:hover {

            background-color:
                rgba(56,189,248,0.1);

            transform: scale(1.01);
        }

        .custom-btn {

            background:
                linear-gradient(
                    to right,
                    #0ea5e9,
                    #06b6d4
                );

            border: none;

            color: white;

            font-weight: bold;

            padding: 12px;
        }

        .custom-btn:hover {

            opacity: 0.9;
        }

        .progress {

            height: 28px;

            border-radius: 10px;

            overflow: hidden;
        }

        .file-card {

            background-color:
                rgba(255,255,255,0.05);

            border-radius: 10px;

            padding: 12px;

            margin-top: 15px;

            display: flex;

            justify-content: space-between;

            align-items: center;
        }

        .feature-card {

            background-color:
                rgba(255,255,255,0.05);

            border-radius: 15px;

            padding: 20px;

            text-align: center;

            height: 100%;

            border:
                1px solid rgba(255,255,255,0.08);
        }

        footer {

            margin-top: 60px;

            padding: 20px;

            text-align: center;

            background-color:
                rgba(0,0,0,0.3);
        }

    </style>

</head>

<body>

    <!-- Navbar -->

    <nav class="navbar navbar-expand-lg navbar-dark">

        <div class="container">

            <a class="navbar-brand fw-bold"
                href="#">

                <i class="bi bi-cloud-arrow-up-fill"></i>

                File Converter Pro

            </a>

        </div>

    </nav>

    <!-- Main -->

    <div class="container">

        <div class="row justify-content-center">

            <div class="col-lg-8">

                <div class="main-box">

                    <h1 class="text-center fw-bold">

                        Convert Files Easily

                    </h1>

                    <p class="text-center text-light">

                        Upload and convert your files instantly

                    </p>

                    <!-- Upload Box -->

                    <div class="drop-zone mt-4">

                        <i class="bi bi-cloud-upload-fill
                            display-3 text-info"></i>

                        <h4 class="mt-3">

                            Drag & Drop Files

                        </h4>

                        <p>OR</p>

                        <input type="file"
                            id="fileInput"
                            class="form-control">

                    </div>

                    <!-- File Info -->

                    <div id="fileContainer"></div>

                    <!-- Format Selection -->

                    <div class="mt-4">

                        <label class="form-label">

                            Select Conversion

                        </label>

                        <select id="conversionType"
                            class="form-select">

                            <option value="pdf-docx">

                                PDF → Word

                            </option>

                            <option value="jpg-pdf">

                                JPG → PDF

                            </option>

                            <option value="png-jpg">

                                PNG → JPG

                            </option>

                            <option value="docx-pdf">

                                Word → PDF

                            </option>

                        </select>

                    </div>

                    <!-- Convert Button -->

                    <div class="d-grid mt-4">

                        <button class="btn custom-btn"
                            id="convertBtn">

                            <i class="bi bi-arrow-repeat"></i>

                            Convert File

                        </button>

                    </div>

                    <!-- Progress -->

                    <div class="progress mt-4">

                        <div class="progress-bar
                            progress-bar-striped
                            progress-bar-animated"

                            id="progressBar"

                            style="width:0%">

                            0%

                        </div>

                    </div>

                    <!-- Loader -->

                    <div class="text-center mt-4"
                        id="loader"
                        style="display:none;">

                        <div class="spinner-border
                            text-info">

                        </div>

                        <p class="mt-2">

                            Processing File...

                        </p>

                    </div>

                    <!-- Download Button -->

                    <div class="d-grid mt-4">

                        <a id="downloadBtn"
                            class="btn btn-success"
                            style="display:none;">

                            <i class="bi bi-download"></i>

                            Download Converted File

                        </a>

                    </div>

                </div>

            </div>

        </div>

        <!-- Features -->

        <div class="row mt-5">

            <div class="col-md-4 mb-3">

                <div class="feature-card">

                    <i class="bi bi-lightning-fill
                        display-5 text-info"></i>

                    <h4 class="mt-3">

                        Fast Conversion

                    </h4>

                    <p>

                        Convert files quickly with API integration.

                    </p>

                </div>

            </div>

            <div class="col-md-4 mb-3">

                <div class="feature-card">

                    <i class="bi bi-phone-fill
                        display-5 text-info"></i>

                    <h4 class="mt-3">

                        Responsive Design

                    </h4>

                    <p>

                        Optimized for mobile, tablet and desktop.

                    </p>

                </div>

            </div>

            <div class="col-md-4 mb-3">

                <div class="feature-card">

                    <i class="bi bi-shield-lock-fill
                        display-5 text-info"></i>

                    <h4 class="mt-3">

                        Secure Upload

                    </h4>

                    <p>

                        Secure and reliable file conversion.

                    </p>

                </div>

            </div>

        </div>

    </div>

    <!-- Footer -->

    <footer>

        © 2026 File Converter Pro

    </footer>

    <script>

        // ====================================
        // ADD YOUR API KEY BELOW
        // ====================================

        const API_KEY =
            "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMWFhNzYzYjdmZGRmZWY0ZWI0M2I0ODlkYWI4OTY0MmJkZmIwODRhZDc0M2I2NDNkY2QwNDUzYjQ5YmIzOWNkMDU4MWU2YWViZDdhNGY2NTciLCJpYXQiOjE3NzgyMzM4NTAuNDQ0Mjc2LCJuYmYiOjE3NzgyMzM4NTAuNDQ0Mjc4LCJleHAiOjQ5MzM5MDc0NTAuNDM2MjU0LCJzdWIiOiI3NTM2NDM1OCIsInNjb3BlcyI6WyJ1c2VyLnJlYWQiLCJ0YXNrLnJlYWQiLCJ0YXNrLndyaXRlIl19.SpJmK8kOV2x8SUX_m3UUCn8CtH72GBL3VUyCU7iQuWrJ_HjvzwN6z5DDK62Fg_eE3jfq_s539q8NOVErS0n7jwYYJnml9Ekx3NL9EFU6Qd-_btS8U3zcn1cG83XiKXGpmevoBP2QilUjQEKShXDzopfmdf2uO6NEYe4aEZoXrU3uemNR7RBB2c9aSG4rYlLQqfWfGqORPO-8tI1CSfDHyVHanZ0Lhrr3QXHYQPUfvXKFkifDRIoWZugwfvVGkYIwAvd99uTY3tOmB_-mZVzQPi6Iky7h4KD7d9YocRbtyJWgxm03PmGYiEhNqibQzbPu8l8Dj1VGXeIEkUweM7HRBLFAl5kBw7_yo-P12ZedWtE85KsVESBATiuJMWpVBoeCYplKpr7BqJ-rm-4VcuH2Y7rYCGTJmjizio4CWFR75EWmpXH7Bnzp7dlT1fiAPmyniaW4PoLX-Dq-JZ2UPwEKkGmdwWUg7JDnlDj2XUGmfcpG2uPkXtV3H9NKg783N5RZmAn42kidenKtYMZ17gIHRlxlLC1uXH6gN7KCmKrRZ0SqnuIKkSzYUXL2DmMt6FaBYloMaj_CG_xJhOd7iM9woHcMhXrrc2_EU005_drw4b_keSsD8cRyuoYoUo8givzVShXbhHO9NwK1ZNsIOllZWbnZBBEO2NWVgQucfUn9Dng";

        // ====================================


        const fileInput =
            document.getElementById("fileInput");

        const fileContainer =
            document.getElementById("fileContainer");

        const progressBar =
            document.getElementById("progressBar");

        const loader =
            document.getElementById("loader");

        const downloadBtn =
            document.getElementById("downloadBtn");

        let selectedFile;


        // File Display

        fileInput.addEventListener(
            "change",

            () => {

                selectedFile =
                    fileInput.files[0];

                if (!selectedFile) return;

                fileContainer.innerHTML =

                `
                <div class="file-card">

                    <div>

                        <i class="bi bi-file-earmark-fill
                            text-info"></i>

                        ${selectedFile.name}

                    </div>

                    <span>

                        ${(selectedFile.size / 1024 / 1024)
                            .toFixed(2)} MB

                    </span>

                </div>
                `;
            }
        );


        // Conversion

        document.getElementById("convertBtn")
            .addEventListener(
                "click",

                async () => {

                    if (!selectedFile) {

                        alert("Please upload a file");

                        return;
                    }

                    loader.style.display =
                        "block";

                    progressBar.style.width =
                        "15%";

                    progressBar.innerHTML =
                        "15%";


                    const conversion =
                        document.getElementById(
                            "conversionType"
                        ).value;

                    let inputFormat = "";
                    let outputFormat = "";


                    if (conversion === "pdf-docx") {

                        inputFormat = "pdf";
                        outputFormat = "docx";
                    }

                    else if (conversion === "jpg-pdf") {

                        inputFormat = "jpg";
                        outputFormat = "pdf";
                    }

                    else if (conversion === "png-jpg") {

                        inputFormat = "png";
                        outputFormat = "jpg";
                    }

                    else {

                        inputFormat = "docx";
                        outputFormat = "pdf";
                    }


                    try {

                        // Create Job

                        const jobResponse =
                            await fetch(
                                "https://api.cloudconvert.com/v2/jobs",
                                {
                                    method: "POST",

                                    headers: {

                                        "Authorization":
                                            "Bearer " + API_KEY,

                                        "Content-Type":
                                            "application/json"
                                    },

                                    body: JSON.stringify({

                                        tasks: {

                                            "upload-file": {

                                                operation:
                                                    "import/upload"
                                            },

                                            "convert-file": {

                                                operation:
                                                    "convert",

                                                input:
                                                    "upload-file",

                                                input_format:
                                                    inputFormat,

                                                output_format:
                                                    outputFormat
                                            },

                                            "export-file": {

                                                operation:
                                                    "export/url",

                                                input:
                                                    "convert-file"
                                            }
                                        }
                                    })
                                }
                            );

                        progressBar.style.width =
                            "35%";

                        progressBar.innerHTML =
                            "35%";


                        const jobData =
                            await jobResponse.json();

                        const uploadTask =
                            jobData.data.tasks.find(
                                task =>
                                    task.name ===
                                    "upload-file"
                            );


                        // Upload File

                        const formData =
                            new FormData();

                        Object.entries(
                            uploadTask.result.form.parameters
                        ).forEach(
                            ([key, value]) => {

                                formData.append(
                                    key,
                                    value
                                );
                            }
                        );

                        formData.append(
                            "file",
                            selectedFile
                        );

                        await fetch(
                            uploadTask.result.form.url,
                            {
                                method: "POST",
                                body: formData
                            }
                        );

                        progressBar.style.width =
                            "60%";

                        progressBar.innerHTML =
                            "60%";


                        // Wait For Completion

                        let exportUrl = "";

                        while (!exportUrl) {

                            const response =
                                await fetch(
                                    `https://api.cloudconvert.com/v2/jobs/${jobData.data.id}`,
                                    {
                                        headers: {

                                            "Authorization":
                                                "Bearer " + API_KEY
                                        }
                                    }
                                );

                            const updatedJob =
                                await response.json();

                            const exportTask =
                                updatedJob.data.tasks.find(
                                    task =>
                                        task.name ===
                                        "export-file"
                                );

                            if (
                                exportTask &&
                                exportTask.status ===
                                "finished"
                            ) {

                                exportUrl =
                                    exportTask.result.files[0].url;
                            }

                            await new Promise(
                                resolve =>
                                    setTimeout(resolve, 2000)
                            );
                        }


                        progressBar.style.width =
                            "100%";

                        progressBar.innerHTML =
                            "100%";

                        loader.style.display =
                            "none";


                        // Download Button

                        downloadBtn.style.display =
                            "block";

                        downloadBtn.href =
                            exportUrl;

                        downloadBtn.download =
                            "converted." +
                            outputFormat;

                    }

                    catch (error) {

                        console.log(error);

                        loader.style.display =
                            "none";

                        alert(
                            "Conversion Failed"
                        );
                    }
                }
            );

    </script>

</body>

</html>
