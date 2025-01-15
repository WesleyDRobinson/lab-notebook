import {Notebook} from './components/notebook/notebook.tsx'
import {Header} from './components/header.tsx'

function App() {
    return (
        <div className="mh1 mh2-ns vh-100">
            <div className="mw9 center">
                <div className="min-vh-100 flex flex-column">
                    <Header/>


                    <main className="flex-grow-1 overflow-auto">
                        <Notebook/>
                    </main>

                    <footer>
                        <div className="pa1 tc">(c) 2025 itsprogrammatic</div>
                    </footer>
                </div>
            </div>
        </div>
    )
}

export default App
