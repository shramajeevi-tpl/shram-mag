// Import the main component
import {Viewer, ViewMode} from '@react-pdf-viewer/core';
import Favicon from 'react-favicon';
import '@react-pdf-viewer/core/lib/styles/index.css';
import {pdfData} from './pdf_data.js'
import favicon from './favicon.ico';
import {useCallback} from "react";

function PDFViewer() {

    const setRenderRange = useCallback((visiblePagesRange) => {
        return {
            startPage: visiblePagesRange.startPage - 5,
            endPage: visiblePagesRange.endPage + 5,
        };
    }, []);

    return (
        <div>
            <Favicon url={favicon}/>
            <Viewer fileUrl={pdfData}
                    viewMode={ViewMode.SinglePage}
                    setRenderRange={setRenderRange}
            />;
        </div>
    );
}
export default PDFViewer;
