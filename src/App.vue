<script>
const frames = [
  [300, "", "", "0000", "Press Next Step to start.", ""],
  [300, "1940", "", "0000", "Fetch the instruction at address 300 into IR.", "PC is at 300, which IR is 1940. The opcode is 1 (Load) and the address is 940."],
  [301, "1940", "0006", "0000", "1 = Load: copy the data at 940 into AC.", "The data at 940 is 6, which is copied into AC."],
  [301, "5941", "0006", "0000", "Fetch the instruction at address 301 into IR.", "PC is at 301, which IR is 5941. The opcode is 5 (Add) and the address is 941."],
  [302, "5941", "0009", "0000", "5 = Add: add the data at 941 to AC (6 + 3 = 9).", "The data at 941 is 3, which is added to AC (6 + 3 = 9)."],
  [302, "2942", "0009", "0000", "Fetch the instruction at address 302 into IR.", "PC is at 302, which IR is 2942. The opcode is 2 (Store) and the address is 942."],
  [303, "2942", "0009", "0009", "2 = Store: copy AC into address 942.", "The value in AC (9) is copied into address 942."],
  [303, "", "0009", "0009", "Program execution completed.", "The total price of nasi lemak and drink is stored at address 942."]
];

export default {
  data() {
    return { step: 0, timer: null };
  },

  computed: {
    now() { return frames[this.step]; },
    prev() { return frames[Math.max(this.step - 1, 0)]; },
    last() { return frames.length - 1; }
  },

  methods: {
    color(i) {
      return { color: this.now[i] !== this.prev[i] ? "red" : "black" };
    },
    next() {
      if (this.step < this.last) this.step++;
      if (this.step === this.last) this.stop();
    },
    auto() {
      if (this.timer) return this.stop();
      if (this.step === this.last) this.step = 0;
      this.timer = setInterval(this.next, 1500);
    },
    stop() {
      clearInterval(this.timer);
      this.timer = null;
    },
    reset() {
      this.stop();
      this.step = 0;
    }
  },

  unmounted() {
    this.stop();
  }
};
</script>

<template>
  <h1>BICS 1302<br>Introduction to Computer Organization<hr>Program Execution Simulator</h1>
  <p>by Group 8</p>

  <p>Program execution is the process by which a computer carries out a program's instructions,
    repeatedly fetching, decoding, and executing them until the program finishes.</p>
  <h4>Internal CPU Registers</h4>
  <p>
    Program counter (PC) : Address of instruction<br>
    Instruction Register (IR) : Instruction being executed<br>
    Accumulator (AC) : Temporary storage
  </p>
  <h4>Instruction Format</h4>
  <!-- <p style = "font-size: smaller;"><i>
    Each format consists of 16 bit spaces
  </i></p> -->
  <p>0[_Opcode_]3|4[____Address____]15</p>
  <h4>Integer Format</h4>
  <p>0[_]|1[_______Magnitude_______]15</p>
  <h4>Examples of Opcodes</h4>
  <p>
    0001(1) = Load AC from memory<br>
    0010(2) = Store AC to memory<br>
    0101(5) = Add to AC from memory
  </p>

  <div class="container">
    <div class="scenario">
      <p>
      <b>Scenario:</b> At a university canteen, a student buys nasi lemak (RM6)
      and a drink (RM3). The CPU adds the two prices and stores the total (RM9)
      for the receipt.
      </p>

      <p><b>Opcodes</b></p>
      <p><b>1 (0001) = Load:</b> memory into the AC.</p>
      <p><b>5 (0101) = Add:</b> add memory to AC.</p>
      <p><b>2 (0010) = Store:</b> AC into memory.</p>
    </div>



    <div class="row">
      <div class="box">
        <h3>Memory</h3>
        <p>300 : 1940</p>
        <p>301 : 5941</p>
        <p>302 : 2942</p>
      </div>

      <div class="box">
        <h3>CPU</h3>
        <p>PC : <span :style="color(0)">{{ now[0] }}</span></p>
        <p>IR : <span :style="color(1)">{{ now[1] }}</span></p>
        <p>AC : <span :style="color(2)">{{ now[2] }}</span></p>
      </div>
    </div>

    <div class="box">
      <h3>Storage</h3>
      <div class="row">
        <p>940 : 0006</p>
        <p>941 : 0003</p>
        <p>942 : <span :style="color(3)">{{ now[3] }}</span></p>
      </div>
    </div>
  </div>

  <p>{{ now[4] }}</p>
  <p style="font-size: smaller;"><i>{{ now[5] }}</i></p>
  <button @click="next" :disabled="step === last">Next Step</button>
  <button @click="auto">{{ timer ? "Pause" : "Auto Run" }}</button>
  <button @click="reset">Reset</button>

  <p style="font-size: smaller;">
  &copy; 2026 BICS 1302 Sect 3 Group 8 | Developed by Khairunnuha. All rights reserved.
  </p>
</template>

<style>
  body {
    margin: 0 auto;
    max-width: 700px;
    padding: 20px;
    font-family: Arial, sans-serif;
    text-align: center;
    background: #f4f6fb;
    color: black;
  }

  h1, h3 { 
    margin-bottom: 0; 
    color: black; 
  }

  .container {
    margin: 20px auto;
    padding: 20px;
    background: whitesmoke;
    border-radius: 10px;
    box-shadow: 0 0 10px #c5d0e0;
  }

  .scenario {
    margin-bottom: 20px;
  }

  .row { 
    display: flex; 
    justify-content: space-around; 
    gap: 20px; 
  }

  .box {
    flex: 1;
    background: white;
    border: 1px solid #c5d0e0;
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 20px;
    box-shadow: 0 0 5px #c5d0e0;
  }

  button {
    margin: 4px;
    padding: 10px 18px;
    border: none;
    border-radius: 6px;
    background: whitesmoke;
    color: black;
    cursor: pointer;
    box-shadow: 0 0 5px #c5d0e0;
  }

  button:hover { 
    background: gray; 
    color: white;
  }

  button:disabled { 
    background: #9ca9b8; 
    cursor: not-allowed; 
    }

</style>