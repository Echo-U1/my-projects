extends CharacterBody2D

class_name Player
signal healthChange
signal died

var speed = 250
var player_state = "idle"

var bow_equipped = false
var bow_cooldown = true
var arrow = preload("res://Scenes/arrow.tscn")

var mouse_loc_from_player := Vector2.ZERO

@export var max_health: int = 10
@onready var current_health: int = max_health
const DAMAGE_RATE = 1
var invincible = false
var invincibility_time = 0.5 


func _physics_process(delta):

	mouse_loc_from_player = get_global_mouse_position() - position


	var direction = Input.get_vector("left", "right", "up", "down")

	if direction == Vector2.ZERO:
		player_state = "idle"
	else:
		player_state = "walk"

	velocity = direction * speed
	move_and_slide()

	
	var overlapping_mobs = %Hitbox.get_overlapping_bodies()
	if overlapping_mobs.size() > 0:
		var damage = DAMAGE_RATE * overlapping_mobs.size() * delta
		take_damage(damage)

	# Aiming marker
	var mouse_pos = get_global_mouse_position()
	$Marker2D.look_at(mouse_pos)


	if Input.is_action_just_pressed("e"):
		bow_equipped = not bow_equipped


	if Input.is_action_just_pressed("left_mouse") and bow_equipped and bow_cooldown:
		bow_cooldown = false
		var arrow_instance = arrow.instantiate()
		arrow_instance.rotation = $Marker2D.rotation
		arrow_instance.global_position = $Marker2D.global_position
		add_child(arrow_instance)
		await get_tree().create_timer(0.4).timeout
		bow_cooldown = true


	play_anim(direction)


func take_damage(amount: float) -> void:
	if invincible:
		return

	current_health = clamp(current_health - amount, 0, max_health)
	healthChange.emit() 

	if current_health <= 0:
		die()
	else:
		become_invincible()


func heal(amount: float) -> void:
	current_health = clamp(current_health + amount, 0, max_health)
	healthChange.emit()


func die() -> void:
	hide()
	$CollisionShape2D.disabled = true
	print("Player died!") 
	died.emit() 



func become_invincible() -> void:
	invincible = true
	var tween = create_tween()
	tween.tween_property($AnimatedSprite2D, "modulate:a", 0.5, 0.1)
	tween.tween_property($AnimatedSprite2D, "modulate:a", 1.0, 0.1)
	await get_tree().create_timer(invincibility_time).timeout
	invincible = false


func play_anim(dir: Vector2) -> void:
	if not bow_equipped:
		speed = 250
		if player_state == "idle":
			$AnimatedSprite2D.play("idle")
		elif player_state == "walk":
			
			if dir.y == -1:
				$AnimatedSprite2D.play("walk-n")
			elif dir.y == 1:
				$AnimatedSprite2D.play("walk-s")
			elif dir.x == -1:
				$AnimatedSprite2D.play("walk-e")
			elif dir.x == 1:
				$AnimatedSprite2D.play("walk-w")

			
			if dir.x > 0.5 and dir.y < -0.5:
				$AnimatedSprite2D.play("walk-ne")
			elif dir.x > 0.5 and dir.y > 0.5:
				$AnimatedSprite2D.play("walk-se")
			elif dir.x < -0.5 and dir.y > 0.5:
				$AnimatedSprite2D.play("walk-sw")
			elif dir.x < -0.5 and dir.y < -0.5:
				$AnimatedSprite2D.play("walk-nw")
	else:
		
		speed = 0
		var angle = mouse_loc_from_player.angle()
		angle = rad_to_deg(angle)

		if angle > -22.5 and angle <= 22.5:
			$AnimatedSprite2D.play("bow-e")
		elif angle > 22.5 and angle <= 67.5:
			$AnimatedSprite2D.play("bow-se")
		elif angle > 67.5 and angle <= 112.5:
			$AnimatedSprite2D.play("bow-s")
		elif angle > 112.5 and angle <= 157.5:
			$AnimatedSprite2D.play("bow-sw")
		elif angle > 157.5 or angle <= -157.5:
			$AnimatedSprite2D.play("bow-w")
		elif angle > -157.5 and angle <= -112.5:
			$AnimatedSprite2D.play("bow-nw")
		elif angle > -112.5 and angle <= -67.5:
			$AnimatedSprite2D.play("bow-n")
		elif angle > -67.5 and angle <= -22.5:
			$AnimatedSprite2D.play("bow-ne")


func start(pos: Vector2) -> void:
	position = pos
	show()
	$CollisionShape2D.disabled = false
