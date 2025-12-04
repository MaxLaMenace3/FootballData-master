function helloWorld() {
  console.log('Hello New World');
}

// Export for use in other modules
module.exports = { helloWorld };

// Run the function if executed directly
if (require.main === module) {
  helloWorld();
}
