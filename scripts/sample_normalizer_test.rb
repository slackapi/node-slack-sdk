require 'minitest/autorun'
require_relative 'sample_normalizer'

class SampleNormalizerTest < Minitest::Test
  def test_twin_keys_become_a_map
    sample = { 'datastore' => { 'name' => 'tasks' }, 'datastore_' => { 'name' => 'tasks' } }
    expected = { '0000000000' => { 'name' => 'tasks' }, '0000000001' => { 'name' => 'tasks' } }
    assert_equal(expected, SampleNormalizer.normalize(sample))
  end

  def test_placeholder_keys_become_a_map
    sample = { '0000000000' => 'Acme', 'T00000000' => 'Acme Sales' }
    expected = { '0000000000' => 'Acme', '0000000001' => 'Acme Sales' }
    assert_equal(expected, SampleNormalizer.normalize(sample))
  end

  def test_lone_trailing_underscore_key_stays_a_class
    sample = { 'foo_' => 'bar' }
    assert_equal(sample, SampleNormalizer.normalize(sample))
  end

  def test_twin_keys_beside_a_plain_key_stay_a_class
    sample = { 'datastore' => 'tasks', 'datastore_' => 'tasks', 'name' => 'general' }
    assert_equal(sample, SampleNormalizer.normalize(sample))
  end

  def test_placeholder_values_are_blanked
    sample = {
      'ok' => true,
      'channel' => { 'id' => 'C00000000', 'name' => 'general' },
      'messages' => [{ 'ts' => '0000000000.000000', 'user' => 'U00000000' }],
    }
    expected = {
      'ok' => true,
      'channel' => { 'id' => '', 'name' => 'general' },
      'messages' => [{ 'ts' => '', 'user' => '' }],
    }
    assert_equal(expected, SampleNormalizer.normalize(sample))
  end
end
