import './App.css'

function App() {
    const getTab = async () => {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        alert(tab.url);
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>My Extension</h2>

            <button onClick={getTab}>
                Get current tab
            </button>
        </div>
    );
}

export default App
