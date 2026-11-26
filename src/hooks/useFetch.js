import { useEffect, useState } from 'react';
import { errMsg } from '../utils/errors';
export default function useFetch(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    let live = true;
    setState(s => ({ ...s, loading: true, error: null }));
    fn().then(data => live && setState({ data, loading: false, error: null }))
        .catch(e => live && setState({ data: null, loading: false, error: errMsg(e) }));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
