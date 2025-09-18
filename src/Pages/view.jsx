import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/css/style.css";
import logo from "../assets/images/212--favicon.png";
import Editor from "@monaco-editor/react";

const renderJson = (data, indent = 2) => {
  if (typeof data === "object" && data !== null) {
    if (Array.isArray(data)) {
      return (
        <span>
          [<br />
          {data.map((item, i) => (
            <div key={i} style={{ marginLeft: indent * 10 }}>
              {renderJson(item, indent + 2)}
              {i < data.length - 1 ? "," : ""}
            </div>
          ))}
          <br />]
        </span>
      );
    } else {
      return (
        <span>
          {"{"}
          <br />
          {Object.entries(data).map(([key, value], i, arr) => (
            <div key={i} style={{ marginLeft: indent * 10 }}>
              <span style={{ color: "#318495" }}>"{key}"</span>:{" "}
              {renderJson(value, indent + 2)}
              {i < arr.length - 1 ? "," : ""}
            </div>
          ))}
          <br />
          {"}"}
        </span>
      );
    }
  } else {
    return <span style={{ color: "#036A07" }}>"{String(data)}"</span>;
  }
};

const View = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const item = state?.item;
  console.log(item);

  if (!item) {
    return (
      <div className="container mt-5">
        <p>No video selected.</p>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <div className="d-flex align-items-center gap-2">
              <img src={logo} className="img-fluid" alt="" />
              <p className="Heading mb-0">Veo3 JSON Prompt</p>
            </div>
          </a>
        </div>
      </nav>

      <div className="container my-5 Body_Bg">
        <div className="row">
          <div className="col-lg-6">
            <div className="Whole_Content">
              <p className="ViewTitle">{item.title}</p>
              <p className="text-muted">{item.description}</p>
              <div>
                <div className="d-flex align-items-center gap-2">
                  <p className="text-muted">{item.Cinematic}</p>
                </div>
              </div>
              <video
                controls
                className="w-100 rounded mb-3"
                style={{ maxHeight: 400, objectFit: "cover" }}
              >
                <source src={item.video} type="video/mp4" />
              </video>
              <div
                className="mt-3"
                dangerouslySetInnerHTML={{ __html: item.htmlformat }}
              />
            </div>
          </div>

          <div className="col-lg-6">
            <div className="Whole_Content">
              <div>
                <p>Veo3 JSON Prompt</p>
                <div className="d-flex align-items-center gap-2">
                  <p className="text-muted">
                    Edit and customize Veo3 JSON prompt
                  </p>
                </div>
                <div>
                  <button
                    className="btn btn-outline btn-sm text-green-500"
                    onClick={() =>
                      navigator.clipboard.writeText(item.jsonprompt)
                    }
                  >
                    <i className="fas fa-copy mr-1"></i> Copy JSON
                  </button>
                </div>
              </div>

              {/* <div>
                {item.jsonprompt && (
                  <pre
                    style={{
                      color: "#fff",
                      padding: "10px",
                      borderRadius: "8px",
                      overflowX: "auto",
                      whiteSpace: "pre-wrap", // ✅ allows wrapping
                      wordBreak: "break-word",
                    }}
                  >
                    {renderJson(JSON.parse(item.jsonprompt))}
                  </pre>
                )}
              </div> */}
              <div>
                {item.jsonprompt && (
                  <Editor
                    height="100vh" // full viewport height
                    defaultLanguage="json"
                    value={JSON.stringify(JSON.parse(item.jsonprompt), null, 2)} // pretty print
                    options={{
                      readOnly: false, // ✅ make it editable
                      minimap: { enabled: false },
                      fontSize: 14,
                      formatOnPaste: true,
                      formatOnType: true,
                      scrollBeyondLastLine: false,
                      wordWrap: "on", // wrap long lines
                      lineNumbers: "on", // ✅ show numbers on the left
                      lineDecorationsWidth: 20, // padding for numbers
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </>
  );
};

export default View;
