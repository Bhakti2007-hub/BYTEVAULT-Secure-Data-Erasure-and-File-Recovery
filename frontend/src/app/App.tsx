import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { useSystemStatus } from '../hooks/useSystemStatus';
import { Overview } from '../pages/Overview';
import { StorageInspection } from '../pages/StorageInspection';
import { BinaryLaboratory } from '../pages/BinaryLaboratory';
import { RecoveryWorkbench } from '../pages/RecoveryWorkbench';
import { FileSystemExplorer } from '../pages/FileSystemExplorer';
import { SecureErasure } from '../pages/SecureErasure';
import { EvidenceVault } from '../pages/EvidenceVault';
import { TechnicalReports } from '../pages/TechnicalReports';
import { Documentation } from '../pages/Documentation';

export function App() {
  const status = useSystemStatus();

  return (
    <BrowserRouter>
      <AppShell status={status}>
        <Routes>
          <Route path="/" element={<Overview status={status} />} />
          <Route path="/inspection" element={<StorageInspection />} />
          <Route path="/binary" element={<BinaryLaboratory />} />
          <Route path="/recovery" element={<RecoveryWorkbench />} />
          <Route path="/filesystem" element={<FileSystemExplorer />} />
          <Route path="/erasure" element={<SecureErasure />} />
          <Route path="/evidence" element={<EvidenceVault status={status} />} />
          <Route path="/reports" element={<TechnicalReports />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
export default App;
