# The java-slack-sdk sample recorder masks each ID as "<letter>00000000" and each
# timestamp as "0000000000.000000", and the samples write each map as a key and its
# twin with a trailing underscore, like "0000000000" and "0000000000_" or
# "datastore" and "datastore_", or as the masked IDs it's keyed by, like "T00000000"
# and "T00000001". quicktype reads a placeholder repeated across a
# sample as an enum or a literal type, and reads an object with word keys as a
# class instead of a map, so these placeholders are blanked and the keys of an
# object whose keys are all map keys renumbered.
module SampleNormalizer
  PLACEHOLDER_VALUE = /\A(?:[A-Z]0{8}|0{10}\.0{6})\z/
  PLACEHOLDER_KEY = /\A(?:0{10}|[A-Z]\d{8})_*\z/

  def self.normalize(node)
    case node
    when Hash
      map = node.keys.all? { |key| map_key?(node, key) }
      node.each_with_index.to_h do |(key, value), index|
        [map ? format('%010d', index) : key, normalize(value)]
      end
    when Array
      node.map { |value| normalize(value) }
    when String
      node.match?(PLACEHOLDER_VALUE) ? '' : node
    else
      node
    end
  end

  def self.map_key?(node, key)
    return true if key.match?(PLACEHOLDER_KEY)

    base = key.delete_suffix('_')
    node.key?(base) && node.key?("#{base}_")
  end
end
