extends Node2D

@export var enemy_scene: PackedScene
@export var spawn_rate: float = 2.0

func _ready():
	$Timer.wait_time = spawn_rate
	$Timer.timeout.connect(_spawn_enemy)
	$Timer.start()

func _spawn_enemy():
	if Global.dog_count >= Global.max_dogs:
		$Timer.stop()
		return
	
	var enemy = enemy_scene.instantiate()
	enemy.global_position = global_position
	get_parent().add_child(enemy)
	Global.dog_count += 1
