import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { SessionPlayer } from "./components/SessionPlayer";
import { StopRecordingButton } from "./components/StopRecordingButton";
import { RecordingCompleteToast } from "./components/RecordingCompleteToast";
import { RecordingControlModal } from "./components/RecordingControlModal";

function App() {
  return (
    <>
      <Toaster />
      <Sonner />
      <SessionPlayer />
      <RecordingControlModal />
      <StopRecordingButton />
      <RecordingCompleteToast />
      <div style={{ padding: '2rem', textAlign: 'center', fontSize: '1.5rem', color: 'black' }}>
        <h1>Debugging Step</h1>
        <p>If you can see this message, the basic app is rendering.</p>
      </div>
    </>
  );
}

export default App;