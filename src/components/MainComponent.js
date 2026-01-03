import { JokoComponent } from 'JokoUI/src/core/joko-state.js';

export class VotingPage extends JokoComponent {
    constructor() {
        super();
        this.setState({
            activeElement: null,
            prabogoVotes: 0,
            jokoUIVotes: 0,
            sawitDBVotes: 0,
            chatMessages: [],
            livechatName: '',
            newMessage: ''
        });
    }

    // Main Handlers
    onUpdate() {
        const lcInput = this._element.querySelector("#livechat-input");
        lcInput.onkeydown = (e) => {
            if (e.key === 'Enter') {
                this.sendMessage(e);
            }
        };

        setTimeout(() => {
            const chatBox = this._element.querySelector('div.border');
            chatBox.scrollTop = chatBox.scrollHeight;
        }, 0);

        if (this.state.activeElement) {
            const input = this._element.querySelector(this.state.activeElement);

            if (input) {
                input.focus();

                const length = input.value.length;
                input.setSelectionRange(length, length);
            }
        }
    }

    // Event handlers
    votePrabogo(e) {
        this.state.prabogoVotes++;
        this.state.activeElement = null;
    }

    voteJokoUI(e) {
        this.state.jokoUIVotes++;
        this.state.activeElement = null;
    }

    voteSawitDB(e) {
        this.state.sawitDBVotes++;
        this.state.activeElement = null;
    }

    updateMessageInput(e) {
        this.state.newMessage = e.target.value;
        this.state.activeElement = "#livechat-input";
    }

    updateMessageName(e) {
        this.state.livechatName = e.target.value;
        this.state.activeElement = "#livechat-name";
    }

    sendMessage(e) {
        if (this.state.newMessage.trim() !== '') {
            const name = this.state.livechatName.trim() === '' ? 'Anon' : this.state.livechatName.trim().substring(0, 20);
            const message = this.state.newMessage.trim().substring(0, 500);
            this.state.chatMessages.push(`<strong>${name}:</strong> ${message}`);
            this.state.newMessage = '';
        }
    }

    // Render component
    render() {
        return `
            <div class="flex flex-col lg:flex-row lg:h-screen">
                <!-- Voting Section -->
                <div class="lg:w-1/2 p-6 bg-gray-100 text-center lg:border-r">
                    <h2 class="text-xl lg:text-4xl font-bold mb-4">Voting Teknologi Terbaik</h2>
                    <div class="flex flex-col items-center justify-center gap-3">
                        <div class="h-full flex items-center justify-center gap-3">
                            <div class="w-1/2 h-50 lg:w-1/2 lg:h-100 flex flex-col items-center bg-white rounded-lg shadow hover:shadow-lg cursor-pointer p-4"
                                data-joko-click="votePrabogo">
                                <img src="/prabogo.png" alt="Prabogo" class="w-40 lg:w-full my-auto object-cover rounded-full mb-3" />
                                <h3 class="text-lg font-semibold mt-auto">Prabogo</h3>
                                <p class="text-sm text-gray-600">Pemilih: ${this.state.prabogoVotes}</p>
                            </div>

                            <div class="w-1/2 h-50 lg:w-1/2 lg:h-100 flex flex-col items-center bg-white rounded-lg shadow hover:shadow-lg cursor-pointer p-4"
                                data-joko-click="voteJokoUI">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="text-center my-auto"><text y=".9em" font-size="80">🎯</text></svg>
                                <h3 class="text-lg font-semibold mt-auto">JokoUI</h3>
                                <p class="text-sm text-gray-600">Pemilih: ${this.state.jokoUIVotes}</p>
                            </div>
                        </div>
                        <div class="flex items-center justify-center">
                            <div class="h-50 lg:w-80 lg:h-80 flex flex-col items-center bg-white rounded-lg shadow hover:shadow-lg cursor-pointer p-4"
                                data-joko-click="voteSawitDB">
                                <img src="/sawitdb.jpg" alt="SawitDB" class="w-60 lg:w-full my-auto object-cover rounded-full mb-3" />
                                <h3 class="text-lg font-semibold mt-auto">SawitDB</h3>
                                <p class="text-sm text-gray-600">Pemilih: ${this.state.sawitDBVotes}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Livechat Section -->
                <div class="lg:w-1/2 p-6 bg-white">
                    <h2 class="text-xl font-bold mb-4">Live Chat</h2>
                    <div class="border h-[20dvh] lg:h-[80dvh] overflow-y-auto p-2 mb-4">
                        ${this.state.chatMessages.map(msg => `<p class="mb-1">${msg}</p>`).join('')}
                    </div>
                    <div class="flex space-x-2">
                        <div class="flex flex-1 flex-col space-y-2">
                            <input 
                                id="livechat-name"
                                type="text" 
                                class="border rounded px-2 py-1" 
                                value="${this.state.livechatName}"
                                data-joko-input="updateMessageName" 
                                placeholder="Masukkan nama..." />
                            <input 
                                id="livechat-input"
                                type="text" 
                                class="border rounded px-2 py-1" 
                                value="${this.state.newMessage}"
                                data-joko-input="updateMessageInput" 
                                placeholder="Masukkan pesan..." />
                        </div>
                        <button 
                            class="px-4 py-2 bg-blue-500 text-white rounded" 
                            data-joko-click="sendMessage">
                            Kirim
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}
export default VotingPage;
