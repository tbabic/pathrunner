const AbilityScoresView = registerComponent('ability-scores-view', {

	props: {
		character: Object
	},

	data() {
		return {
			abilityScores: this.character.abilityScores
		};
	},

	computed: {
		scores() {
			return this.abilityScores.toArray();
		},

		pointBuyCost() {
			return this.abilityScores.getPointBuyCost();
		},

		isComplete() {
			return this.scores.every(score =>
				score.value !== null && score.value !== ''
			);
		},

		isValid() {
			return this.scores.every(score =>
				Number.isInteger(score.value) && score.value > 0
			);
		}
	},

	watch: {
		isComplete: {
			immediate: true,
			handler(value) {
				this.$emit('completion-change', value);
			}
		},

		isValid: {
			immediate: true,
			handler(value) {
				this.$emit('validation-change', value);
			}
		}
	},

	template: `
		<div>
			<h4>Ability Scores</h4>

			<div class="row g-3">
				<div
					v-for="score in scores"
					:key="score.name"
					class="col-12 col-md-2"
				>
					<div class="row align-items-center g-2">
						<div class="col-3 col-md-12">
							<strong class="text-uppercase">
								{{ score.name.substring(0, 3) }}
							</strong>
						</div>

						<div class="col-3 col-md-12">
							<small>Base</small>
							<input
								type="number"
								class="form-control"
								v-model.number="score.value"
							/>
						</div>

						<div class="col-3 col-md-12">
							<small>Final</small>
							<div>{{ score.getValue() }}</div>
						</div>

						<div class="col-3 col-md-12">
							<small>Modifier</small>
							<div>{{ score.getModifier() }}</div>
						</div>
					</div>
				</div>
			</div>

			<hr />

			<div>
				Point buy cost: {{ pointBuyCost ?? 'N/A' }}
			</div>
		</div>
	`

});