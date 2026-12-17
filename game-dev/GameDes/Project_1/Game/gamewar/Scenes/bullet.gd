extends Area2D

@export var speed: float = 400.0
@export var direction: Vector2 = Vector2.RIGHT
@export var max_distance: float = 500.0

var distance_traveled: float = 0.0

func _ready():
	# Auto-remove bullet after 2 seconds (safety measure)
	$LifetimeTimer.start(2.0)

func _physics_process(delta):
	var movement = direction * speed * delta
	position += movement
	distance_traveled += movement.length()
	
	# Remove bullet if it travels too far
	if distance_traveled >= max_distance:
		queue_free()

func _on_lifetime_timer_timeout():
	queue_free()

func _on_body_entered(body):
	# Don't destroy bullet if it hits the player
	if body.is_in_group("player"):
		return
	
	# Handle hitting enemies or other objects
	if body.has_method("take_damage"):
		body.take_damage(1)
	
	queue_free()
