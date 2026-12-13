import MacWindow from './MacWindow'
import StackExplorer from '../technology/StackExplorer'

export default function StackDialog({ onClose }) {
  return <MacWindow title="stack.json" size="stack" onClose={onClose}><StackExplorer/></MacWindow>
}
