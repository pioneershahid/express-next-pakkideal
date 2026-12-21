import PrivateFeature from "@/components/PrivateFeature";
import UploadPicker from "@/components/UploadPicker";

/** Render the files route using its feature component. The page supplies the feature?s initial view. */
export default function FilesPage() { return <PrivateFeature title="My files"><UploadPicker /></PrivateFeature>; }
