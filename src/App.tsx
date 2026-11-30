import EditorShell from './features/editor/EditorShell'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'

const icpFiling = import.meta.env.ICP_FILING as string
const mpsFiling = import.meta.env.MPS_FILING as string
const mpsFilingUrl = import.meta.env.MPS_FILING_URL as string

function App() {
  return <Box sx={{ display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', minHeight: '100dvh', height: { md: '100dvh' } }}>
    <EditorShell />
    {icpFiling && <Typography component="footer" variant="caption" color="text.secondary" sx={{ textAlign: 'center', px: 2, py: 1, overflowWrap: 'anywhere' }}>
      © 2026 Perqin | <Link href="http://beian.miit.gov.cn/" color="inherit">{icpFiling}</Link>
      {mpsFiling && mpsFilingUrl && <> | <Link href={mpsFilingUrl} rel="noreferrer" target="_blank" color="inherit"><Box component="img" src={`${import.meta.env.BASE_URL}mps-icon.png`} alt="" sx={{ width: '1em', height: '1em', objectFit: 'contain', verticalAlign: 'text-bottom', mr: '0.25em' }} />{mpsFiling}</Link></>}
    </Typography>}
  </Box>
}

export default App
