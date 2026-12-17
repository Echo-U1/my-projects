extends TextureProgressBar

class_name HealthBar
@export var player:Player

func _ready() -> void:
	player.healthChange.connect(update)
	update()

func update():
	value = player.current_health * 100 / player.max_health
