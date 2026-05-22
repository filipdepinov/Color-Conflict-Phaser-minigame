const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#faf1d6',
    scene: {
      preload: preload,
      create: create,
      update: update
    }
  };
  
  const game = new Phaser.Game(config);
  
  let wordText;
  let buttons = [];
  let colors = ['Red', 'Green', 'Blue'];
  let colorHex = ['#FF0000', '#00FF00', '#0000FF'];
  let correctColorIndex;
  let feedbackText;
  let timerText;
  let scoreText; // Define score text object
  let timerValue = 60; // 1 minute
  let gameOver = false;
  let score = 0; // Initialize score
  let startButton;
  
  function preload() {
    // Preload assets if needed (not necessary for this example)
  }
  
  function create() {
    // Create Start Game button
    createStartButton(this);
  }
  
  function update() {
    // Logic for updating the game (not needed here)
  }
  
  function createStartButton(scene) {
    // Create the Start Game button
    startButton = scene.add.text(400, 300, 'Start Game', {
      fontSize: '32px',
      backgroundColor: '#ddd',
      padding: { x: 20, y: 10 },
      color: '#000',
      align: 'center'
    })
    .setOrigin(0.5)
    .setInteractive()
    .on('pointerdown', () => startGame(scene)) // Start the game on click
    .on('pointerover', () => startButton.setStyle({ backgroundColor: '#bbb' }))
    .on('pointerout', () => startButton.setStyle({ backgroundColor: '#ddd' }));
  }
  
  function startGame(scene) {
    // Remove Start Game button
    startButton.destroy();
  
    // Display the word with a random color
    displayWord(scene);
  
    // Create buttons for color choices
    createButtons(scene);
  
    // Display timer
    timerText = scene.add.text(400, 50, `Time Left: ${timerValue}`, {
      fontSize: '32px',
      color: '#000'
    }).setOrigin(0.5);
  
    // Display score
    scoreText = scene.add.text(400, 100, `Score: ${score}`, {
      fontSize: '32px',
      color: '#000'
    }).setOrigin(0.5);
  
    // Decrement timer every second
    scene.time.addEvent({
      delay: 1000,
      callback: () => {
        if (!gameOver) {
          timerValue--;
          timerText.setText(`Time Left: ${timerValue}`);
          if (timerValue <= 0) {
            endGame(scene); // End the game when the timer runs out
          }
        }
      },
      loop: true
    });
  }
  
  function displayWord(scene) {
    const randomWordIndex = Phaser.Math.Between(0, colors.length - 1);
    correctColorIndex = Phaser.Math.Between(0, colors.length - 1);
  
    // Remove previous text if it exists
    if (wordText) wordText.destroy();
  
    // Add the word in a random color
    wordText = scene.add.text(
      400,
      200,
      colors[randomWordIndex],
      { fontSize: '64px', color: colorHex[correctColorIndex] }
    ).setOrigin(0.5);
  }
  
  function createButtons(scene) {
    // Clear previous buttons if they exist
    buttons.forEach(button => button.destroy());
    buttons = [];
  
    const buttonWidth = 150;
    const buttonSpacing = 20; // Spacing between buttons
    const totalWidth = buttonWidth * colors.length + buttonSpacing * (colors.length - 1);
    const startX = (config.width - totalWidth) / 2;
  
    for (let i = 0; i < colors.length; i++) {
      const button = scene.add.text(startX + i * (buttonWidth + buttonSpacing), 400, colors[i], {
        fontSize: '32px',
        backgroundColor: '#ddd',
        padding: { x: 20, y: 10 },
        color: '#000',
        align: 'center',
        fixedWidth: buttonWidth // Ensure all buttons are the same width
      })
      .setInteractive()
      .on('pointerdown', () => checkAnswer(scene, i))
      .on('pointerover', () => button.setStyle({ backgroundColor: '#bbb' }))
      .on('pointerout', () => button.setStyle({ backgroundColor: '#ddd' }));
  
      buttons.push(button);
    }
  }
  
  function checkAnswer(scene, index) {
    if (gameOver) return;
  
    // Remove feedback texts if they exist
    if (feedbackText) feedbackText.destroy();
  
    if (index === correctColorIndex) {
      // Correct answer
      feedbackText = scene.add.text(400, 500, 'Correct!', { fontSize: '32px', color: '#00FF00' }).setOrigin(0.5);
      score += 5; // Add 5 points for correct answer
    } else {
      // Incorrect answer
      feedbackText = scene.add.text(400, 500, 'Wrong!', { fontSize: '32px', color: '#FF0000' }).setOrigin(0.5);
      score -= 5; // Subtract 5 points for wrong answer
    }
  
    // Update the score text
    scoreText.setText(`Score: ${score}`);
  
    // Remove feedback text after 1 second
    scene.time.delayedCall(1000, () => {
      if (feedbackText) feedbackText.destroy();
      displayWord(scene); // Refresh with a new word
    });
  }
  
  function endGame(scene) {
    gameOver = true;
  
    // Destroy existing texts and buttons
    if (wordText) wordText.destroy();
    buttons.forEach(button => button.destroy());
    if (feedbackText) feedbackText.destroy();
    if (timerText) timerText.destroy();
    if (scoreText) scoreText.destroy();
  
    // Display "Game Over" message
    scene.add.text(400, 300, 'Game Over!', { fontSize: '64px', color: '#FF0000' }).setOrigin(0.5);
  
    // Display score at the end
    scene.add.text(400, 400, `Your Score: ${score}`, { fontSize: '32px', color: '#000' }).setOrigin(0.5);
  }
  