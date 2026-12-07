

class EffectValue {

	description = '';
}

class DescriptiveEffectValue extends EffectValue {

}

class TargetedEffectValue extends EffectValue {
	targetPropertyName = null;
	source = null;
}

class ClassSkillEffectValue extends TargetedEffectValue {
	
}

const StackingRule = {

	DEFAULT: 'default',
	YES: 'yes',
	FALSE: 'no'

};

class NumericEffectValue extends TargetedEffectValue {

	value = null;
	type = BonusType.UNTYPED;
	situationalCondition = null;
	stackingRule = StackingRule.DEFAULT;

	isStacking() {
		if (this.stackingRule !==  StackingRule.DEFAULT) {
			return this.stackingRule == StackingRule.YES;
		}
		return this.type.stackable;
	}

}
class Bonus extends NumericEffectValue {};

class Penalty extends NumericEffectValue {};

class FixedValue extends NumericEffectValue {}

class Multiplier extends NumericEffectValue {}



