/**
 * Nexio AI - Speech Recognition & Voice Synthesis Agent
 * Enables real-time two-way voice communication, continuous dialogue,
 * and spoken responses from Nexio AI.
 */

class VoiceAgent {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.speechEnabled = true;
    this.conversationalLoop = false; // Auto-listen after Nexio AI finishes speaking
    this.onResultCallback = null;
    this.onStatusChangeCallback = null;
    this.onSpeakingChangeCallback = null;
    this.transcript = '';

    this.initSpeechRecognition();
  }

  initSpeechRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onstart = () => {
        this.isListening = true;
        this.notifyStatus('listening');
      };

      this.recognition.onresult = (event) => {
        let current = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          current += event.results[i][0].transcript;
        }
        this.transcript = current;
        if (this.onResultCallback) {
          this.onResultCallback(current, event.results[event.results.length - 1].isFinal);
        }
      };

      this.recognition.onerror = (event) => {
        console.warn('Speech recognition event:', event.error);
        this.isListening = false;
        this.notifyStatus('error');
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.notifyStatus('idle');
      };
    } else {
      console.warn('Web Speech API is not supported in this browser.');
    }
  }

  startListening(onResult, onStatusChange) {
    if (onResult) this.onResultCallback = onResult;
    if (onStatusChange) this.onStatusChangeCallback = onStatusChange;
    this.transcript = '';

    if (!this.recognition) {
      alert('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari, or use the text prompt bar.');
      return false;
    }

    try {
      this.recognition.start();
      return true;
    } catch (e) {
      console.warn('Error starting speech recognition:', e);
      return false;
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.notifyStatus('idle');
    }
  }

  toggleListening(onResult, onStatusChange) {
    if (this.isListening) {
      this.stopListening();
      return false;
    } else {
      return this.startListening(onResult, onStatusChange);
    }
  }

  notifyStatus(status) {
    if (this.onStatusChangeCallback) {
      this.onStatusChangeCallback(status);
    }
  }

  setSpeakingState(state) {
    this.isSpeaking = state;
    if (this.onSpeakingChangeCallback) {
      this.onSpeakingChangeCallback(state);
    }
  }

  /**
   * Speak a message from Nexio AI using Text-to-Speech
   * Supports an onEnd callback for continuous conversation flow
   */
  speak(text, onEnd) {
    if (!this.speechEnabled || !window.speechSynthesis) {
      if (onEnd) onEnd();
      return;
    }

    try {
      window.speechSynthesis.cancel(); // stop previous utterance
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      utterance.lang = 'en-US';

      // Pick a natural sounding voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) =>
          v.name.includes('Google') ||
          v.name.includes('Natural') ||
          v.name.includes('Samantha') ||
          v.name.includes('David') ||
          v.name.includes('Daniel')
      );
      if (preferred) utterance.voice = preferred;

      this.setSpeakingState(true);

      utterance.onend = () => {
        this.setSpeakingState(false);
        if (onEnd) onEnd();
        // If conversational loop is active, start listening for user's voice reply
        if (this.conversationalLoop && this.onResultCallback) {
          setTimeout(() => {
            this.startListening();
          }, 300);
        }
      };

      utterance.onerror = () => {
        this.setSpeakingState(false);
        if (onEnd) onEnd();
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('TTS Error:', e);
      this.setSpeakingState(false);
      if (onEnd) onEnd();
    }
  }

  toggleSound() {
    this.speechEnabled = !this.speechEnabled;
    if (!this.speechEnabled && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      this.setSpeakingState(false);
    }
    return this.speechEnabled;
  }

  toggleConversationalLoop() {
    this.conversationalLoop = !this.conversationalLoop;
    return this.conversationalLoop;
  }
}

export const voiceAgent = new VoiceAgent();
