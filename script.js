// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Get references to all the HTML elements we need ---
  const messageInput = document.getElementById('message-input');
  const encodeBtn = document.getElementById('encode-btn');
  const dnaSequenceOutput = document.getElementById('dna-sequence-output');
  const decodeBtn = document.getElementById('decode-btn');
  const decodedMessageOutput = document.getElementById(
    'decoded-message-output'
  );

  // --- 2. Store our application's "state" (data) ---
  // We need to remember the original message to decode it later.
  let originalMessage = messageInput.value;

  // --- 3. Define our functions ---

  function handleEncode() {
    // **IN A REAL APP:**
    // 1. Convert 'messageInput.value' string to binary
    // 2. Map binary groups to DNA bases (A, C, G, T)
    // 3. Set 'dnaSequenceOutput.value' with the result.

    // **For this simulation:**
    const message = messageInput.value;
    console.log('Encoding:', message);

    // Save the message for the decode function
    originalMessage = message;

    // Generate a placeholder sequence
    const simulatedSequence = `SIMULATED_SEQUENCE_FOR: "${message}"\nGATC GATC ATGC TCGA GATC GATC ATGC TCGA\nAGCC CACC CTA ICTA GTAC EACAN TCTA CTAC\n... ... ... ... ... ... ... ... ... ...`;

    // Update the UI
    dnaSequenceOutput.value = simulatedSequence;
    decodedMessageOutput.value = ''; // Clear previous decode
  }

  function handleDecode() {
    // **IN A REAL APP:**
    // 1. Take 'dnaSequenceOutput.value' and map bases back to binary
    // 2. Convert the binary string back to a text string
    // 3. Set 'decodedMessageOutput.value' with the result.

    // **For this simulation:**
    // We'll just "decode" back to the original message we saved.
    console.log('Decoding sequence...');
    decodedMessageOutput.value = originalMessage;
  }

  // --- 4. Attach event listeners to the buttons ---
  encodeBtn.addEventListener('click', handleEncode);
  decodeBtn.addEventListener('click', handleDecode);
});