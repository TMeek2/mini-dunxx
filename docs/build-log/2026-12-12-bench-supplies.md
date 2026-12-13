# What arrived and what we can test on USB

The first electronics order arrived. The YEJMKJ boards have 22 pins per row. Our Freenove FNK0091 breakout has 20 sockets per row. Offsetting the board would put the wrong signals on the screws. We kept the five boards for bare USB tests and ordered a matching Freenove FNK0099 Lite two-pack. One Lite will go in the cabinet. The other is a spare.

We kept the Mean Well LRS-150-12 and the wire we already have. We also ordered [five bench supplies](../hardware/bill-of-materials.md#additional-parts-for-the-bench). The ceramics go on the two buffers. The electrolytics go at the player and on the 5 V bus. The rings, standard blades and extra holders complete the planned DC distribution once we verify their fit and ratings.

The first kit has four holders. We can use those for the [short bench setup](../hardware/connections.md#fuses) with the correct blades. The full layout uses seven holders and leaves one spare. None of the DC holders can replace the AC line fuse that came out with the main board.

## Next

1. Run the [USB test](../build-guide.md#81-load-the-test-sketch) with a bare spare. Keep the cabinet unplugged.
2. Trace the harness before cutting. Identify the converter pairs, optocoupler voltage option and ticket interface. These markings are missing.
3. Build [board A](../hardware/perfboards.md#board-a) and check the new parts as they arrive. Permanent mounting can wait.

The cabinet has yet to pass bench tests. Game firmware is still pending. No replacement motor has been ordered. Keep F5 out.
