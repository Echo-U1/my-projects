extends CanvasLayer

signal start_game
var best_time := 0

func show_message(text):
	$Message.text = text
	$Message.show()
	$MessageTimer.start()
	
func show_game_over(score: int):
	$Message.text = "You Died!"
	$Message.show()

	await get_tree().create_timer(2.0).timeout
	if score > best_time:
		best_time = score
	$Message.text = "Time:\n" + str(score) + "s\n" \
					+ "\nBest Time:\n" + str(best_time) + "s"
	$Message.show()

	await get_tree().create_timer(1.5).timeout
	$start_button.show()

func restart_button():
	$start_button.text = "RESTART"

func update_score(score):
	$ScoreLabel.text = str(score)
	if score > best_time:
		best_time = score
	$BestTime.text = "Best Time:\n" + str(best_time)

func _on_start_button_pressed():
	$start_button.hide()
	start_game.emit()

func _on_message_timer_timeout():
	$Message.hide()
