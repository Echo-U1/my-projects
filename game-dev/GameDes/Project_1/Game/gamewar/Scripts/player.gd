extends CharacterBody2D

const SPEED = 200.0
const JUMP_VELOCITY = -400.0
@onready var animated_sprite: AnimatedSprite2D = $AnimatedSprite2D
@onready var fx: AnimatedSprite2D = $FX

# Shooting variables
@export var bullet_scene: PackedScene
@export var shoot_cooldown: float = 0.3
var can_shoot: bool = true
var shoot_direction: Vector2 = Vector2.RIGHT

# Reference to the cooldown timer
@onready var shoot_cooldown_timer: Timer = $ShootCooldown

func _ready():
	# Make sure the timer exists before connecting
	if shoot_cooldown_timer:
		shoot_cooldown_timer.timeout.connect(_on_shoot_cooldown_timeout)
	else:
		push_error("ShootCooldown timer node is missing!")

func _physics_process(delta: float) -> void:
	# Add the gravity.
	if not is_on_floor():
		velocity += get_gravity() * delta

	# Handle jump.
	if Input.is_action_just_pressed("jump") and is_on_floor():
		velocity.y = JUMP_VELOCITY

	# Get the input direction and handle the movement/deceleration.
	var direction := Input.get_axis("move_left", "move_right")
	
	# Update shooting direction based on movement
	if direction != 0:
		shoot_direction = Vector2.RIGHT if direction > 0 else Vector2.LEFT
	
	if direction > 0:
		animated_sprite.flip_h = false
		
	elif direction < 0:
		animated_sprite.flip_h = true
		
	
	if is_on_floor():
		if direction == 0:
			animated_sprite.play("idle")
		else:
			animated_sprite.play("run")
	else:
		animated_sprite.play("jump")
	
	# Handle shooting input
	if Input.is_action_just_pressed("left_click") and can_shoot:
		shoot()
		
	
	if direction:
		velocity.x = direction * SPEED
	else:
		velocity.x = move_toward(velocity.x, 0, SPEED)

	move_and_slide()

func shoot():
	if bullet_scene == null:
		push_error("Bullet scene not assigned to player!")
		return
	
	can_shoot = false
	
	# Create bullet instance
	var bullet = bullet_scene.instantiate()
	
	# Position bullet at gun point
	var bullet_offset = Vector2(20, -10)
	if shoot_direction.x < 0:
		bullet_offset.x *= -1
	
	bullet.global_position = global_position + bullet_offset
	bullet.direction = shoot_direction
	
	# Add bullet to the scene
	get_parent().add_child(bullet)
	
	# Start cooldown timer - check if it exists first
	if shoot_cooldown_timer:
		shoot_cooldown_timer.start(shoot_cooldown)
	else:
		# Fallback: manually reset after cooldown time
		await get_tree().create_timer(shoot_cooldown).timeout
		can_shoot = true

func _on_shoot_cooldown_timeout():
	can_shoot = true
