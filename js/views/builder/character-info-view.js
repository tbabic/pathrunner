const CharacterInfoView = registerComponent('character-info-view', {

	components: {
		'input-field': InputComponent,
		'selection-field': SelectionComponent,
		'textarea-field': TextareaComponent
	},

	props: {
		info: Object
	},

	emits: ['completion-change', 'validation-change'],

	data() {
		return {
			fields: [
				{
					key: 'name',
					labelText: 'Name',
					component: 'input-field',
					layout: 'col-12 col-md-9'
				},
				{
					key: 'gender',
					labelText: 'Gender',
					component: 'selection-field',
					layout: 'col-6 col-md-3',
					props: {
						options: ['Male', 'Female', 'Other']
					}
				},
				{
					key: 'alignment',
					labelText: 'Alignment',
					component: 'selection-field',
					layout: 'col-6 col-md-4',
					props: {
						options: [
							'Lawful Good',
							'Neutral Good',
							'Chaotic Good',
							'Lawful Neutral',
							'True Neutral',
							'Chaotic Neutral',
							'Lawful Evil',
							'Neutral Evil',
							'Chaotic Evil'
						]
					}
				},
				{
					key: 'deity',
					labelText: 'Deity',
					component: 'input-field',
					layout: 'col-6 col-md-4'
				},
				{
					key: 'homeland',
					labelText: 'Homeland',
					component: 'input-field',
					layout: 'col-6 col-md-4'
				},
				{
					key: 'age',
					labelText: 'Age',
					component: 'input-field',
					layout: 'col-4',
					props: {
						type: 'number'
					}
				},
				{
					key: 'height',
					labelText: 'Height',
					component: 'input-field',
					layout: 'col-4'
				},
				{
					key: 'weight',
					labelText: 'Weight',
					component: 'input-field',
					layout: 'col-4'
				},
				{
					key: 'description',
					labelText: 'Description',
					component: 'textarea-field',
					layout: 'col-12',
					props: {
						rows: 3
					}
				}
			]
		};
	},

	computed: {
		isComplete() {
			return this.info.name.trim().length > 0;
		},

		isValid() {
			return this.isComplete;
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
		<div class="row g-3">
			<div v-for="field in fields"
				:key="field.key"
				:class="field.layout">

				<component
					:is="field.component"
					:label-text="field.labelText"
					:initial-value="info[field.key]"
					v-bind="field.props"
					@change="value => info[field.key] = value"
				/>

			</div>
		</div>
	`

});