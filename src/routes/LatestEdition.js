import EditionDisplay from "../components/EditionDisplay";
import {editionsList} from "../resources/editions/EditionsList";


function LatestEdition() {
    editionsList.sort(
        (a, b) => b.edition - a.edition);
    const latestEdition = editionsList[0];
    return (<EditionDisplay filePath={latestEdition.filePath}/>);
}

export default LatestEdition;
