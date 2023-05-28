// Import the main component
import {Viewer} from '@react-pdf-viewer/core';
import Favicon from 'react-favicon';
import '@react-pdf-viewer/core/lib/styles/index.css';
import {pdfData} from './pdf_data.js'
import favicon from './favicon.ico';
function PDFViewer() {

    return (
        <div>
            <Favicon url={favicon} />
            <Viewer fileUrl={pdfData}/>;
        </div>
    );
}

export default PDFViewer;
