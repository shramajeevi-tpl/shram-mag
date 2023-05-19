import logo from './logo.svg';
import './App.css';
import {Worker} from "@react-pdf-viewer/core";
import PDFViewer from "./PDFViewer";

function App() {
  return (
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
        <PDFViewer/>
      </Worker>
  );
}

export default App;
