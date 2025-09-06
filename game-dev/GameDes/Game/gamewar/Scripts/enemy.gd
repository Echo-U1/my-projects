extends CharacterBody2D


const SPEED = 100.0
@onready var animated_sprite: AnimatedSprite2D = $AnimatedSprite2D
var direction = 1

@onready var ray_cast_left: RayCast2D = $RayCastLeft
@onready var ray_cast_right: RayCast2D = $RayCastRight

func _physics_process(delta: float) -> void:
	# Add the gravity.
	if not is_on_floor():
		velocity += get_gravity() * delta

func _process(delta) -> void:
	if direction == 1:
		animated_sprite.flip_h = false
	else:
		animated_sprite.flip_h = true
	
	if ray_cast_right.is_colliding():
		direction = -1
		
	if ray_cast_left.is_colliding():
		direction = 1
	position.x += direction * SPEED * delta
