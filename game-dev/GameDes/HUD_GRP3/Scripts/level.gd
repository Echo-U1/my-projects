extends Node

@export var player: Player
@export var healthbar: HealthBar

var score

func _ready() -> void:
	if player:
		player.died.connect(game_over)

func game_over():
	$HUD.show_game_over(score)	
	$ScoreTimer.stop()
	$MobTimer.stop()
	get_tree().call_group("mobs", "queue_free")
	$HUD.restart_button()

func new_game():
	score = 0
	$HUD.update_score(score)
	$HUD.show_message("SURVIVE!")
	player.show()
	player.current_health = player.max_health
	player.position = Vector2(0, 0)
	healthbar.update()
	$StartTimer.start()
	
func _on_mob_timer_timeout() -> void:
	var slime = preload("res://Scenes/enemy.tscn").instantiate()
	slime.add_to_group("mobs")
	%PathFollow2D.progress_ratio = randf()
	slime.global_position = %PathFollow2D.global_position
	add_child(slime)

func _on_score_timer_timeout():
	score += 1
	$HUD.update_score(score)

func _on_start_timer_timeout():
	$MobTimer.start()
	$ScoreTimer.start()
