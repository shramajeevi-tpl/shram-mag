// Import the main component
import {Viewer} from '@react-pdf-viewer/core';

import '@react-pdf-viewer/core/lib/styles/index.css';
import {pdfData} from './pdfdata'

function PDFViewer() {

    return (
        <div>
            <Viewer fileUrl={pdfData}/>;
        </div>
    );
}

export default PDFViewer;
