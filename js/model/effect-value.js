

class EffectValue {

	description = '';
}

class DescriptiveEffectValue extends EffectValue {

}

class ClassSkillEffectValue extends EffectValue {
	targetProperty = null;
}


class NumericEffectValue extends EffectValue {

	targetProperty = null;
	value = null;
	type = null;
	situationalCondition = null;

}
class Bonus extends NumericEffectValue {};

class Penalty extends NumericEffectValue {};

class FixedValue extends NumericEffectValue {}

class Multiplier extends NumericEffectValue {}



